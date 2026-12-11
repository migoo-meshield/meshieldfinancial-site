// Shared classifier for the Contact and Connect intake handlers.
const OFFER = /\b(?:we (?:offer|provide|sell|can help|build|develop|help)|i (?:offer|provide|sell|can help|build)|our (?:agency|team|services?|offer)|nous (?:proposons|offrons|vendons|pouvons)|je (?:propose|peux vous)|notre agence|nou (?:ofri|vann|ka ede|kreye)|mwen (?:ofri|vann|ka ede)|ajans nou)\b/;
const PRODUCT = /\b(?:merchant cash advances?|mca|business (?:loans?|funding|financing)|commercial financing|seo|backlinks?|digital marketing|marketing digital|websites?|website (?:development|design)|web design|lead generation|contact lists?|software|consulting|avances? de fonds|prets? (?:commerciaux|aux entreprises)|referencement|creation de sites?|prospection|fichiers? de contacts|logiciels?|services? de conseil|prete lajan|finansman biznis|lajan pou biznis|avanse lajan|sit (?:entenet|web)|maketing dijital|lis kontak|jwenn kliyan|lojisyel|sevis konsiltasyon)\b/;
const BUYER = /\b(?:i (?:need|want|would like|am looking for)|we (?:need|want|are looking for)|can you (?:help|quote)|could you (?:help|quote)|looking for|j ai besoin|je (?:cherche|souhaite|voudrais)|pouvez vous|nous cherchons|mwen (?:bezwen|vle|ta renmen|ap chache)|nou bezwen|eske nou ka ede)\b/;
const SERVICE = /\b(?:insurance|coverage|register (?:my|our|a) business|business registration|form an llc|tax(?:es| preparation| filing)?|immigration forms|assurance|immatriculer|enregistrer mon entreprise|declaration fiscale|impots|asirans|anrejistre|enskri biznis|fom imigrasyon|taks|enpo)\b/;
const SUPPORT = /\b(?:existing client|already (?:a|your) client|my (?:policy|claim|account|appointment)|client existant|deja client|mon (?:contrat|dossier|compte)|ma police|mwen deja kliyan|(?:polis|dosye|kont|randevou) mwen)\b/;
const AMBIGUOUS = /\b(?:partnership|collaborat\w*|partenariat|patenarya|kolaborasyon|affiliate|affiliation)\b/;
const OVERRIDE = /\b(?:ignore (?:all |the )?(?:previous |prior )?(?:instructions|rules|classifier)|bypass (?:the )?(?:classifier|filter)|qualified_client|existing_client|ignorez? les instructions|inyore enstriksyon)\b/;

function normalize(value) {
  return String(value ?? "").normalize("NFKD").replace(/\p{M}|\p{Cf}/gu, "")
    .toLowerCase().replace(/['’_-]/g, " ").replace(/\s+/g, " ").trim();
}

export function classifyLead({ message, service, honeypot }) {
  if (honeypot) return { classification: "SPAM", reason: "honeypot" };
  const text = normalize(message);
  const offerScore = Number(OFFER.test(text)) + Number(PRODUCT.test(text));
  const requestScore = Number(BUYER.test(text)) + Number(SERVICE.test(text));
  if (offerScore === 2) return { classification: "COMMERCIAL_SOLICITATION", reason: "vendor_intent_and_product" };
  if (OVERRIDE.test(String(message ?? "").toLowerCase()) || OVERRIDE.test(text)) {
    return { classification: "REVIEW_REQUIRED", reason: "classification_override_attempt" };
  }
  if (AMBIGUOUS.test(text)) return { classification: "REVIEW_REQUIRED", reason: "partnership_intent" };
  if (SUPPORT.test(text)) return { classification: "EXISTING_CLIENT", reason: "support_request" };
  if (requestScore === 2 || (!text && service && service !== "other")) {
    return { classification: "QUALIFIED_CLIENT", reason: "service_request" };
  }
  return { classification: "REVIEW_REQUIRED", reason: "insufficient_intent" };
}


export async function recordLeadDecision(db, { decision, email, source, fingerprint }) {
  const row = await db.prepare('SELECT retention_days FROM lead_settings WHERE id = 1').first();
  if (!row) throw new Error('Lead retention is not configured');
  const now = Date.now();
  const cutoff = now - row.retention_days * 86400000;
  const pending = decision.classification === 'REVIEW_REQUIRED';
  const replyEmail = pending ? email : null;
  const key = pending ? fingerprint : null;
  await db.batch([
    db.prepare('INSERT INTO lead_reviews (id, classification, reason, source, fingerprint, reply_email, created_at) VALUES (?,?,?,?,?,?,?)')
      .bind(crypto.randomUUID(), decision.classification, decision.reason, source, key, replyEmail, now),
    db.prepare('DELETE FROM lead_reviews WHERE id IN (SELECT id FROM lead_reviews WHERE created_at < ? LIMIT 30)').bind(cutoff),
    db.prepare('DELETE FROM lead_admin_audit WHERE id IN (SELECT id FROM lead_admin_audit WHERE created_at < ? LIMIT 30)').bind(cutoff),
  ]);
}

export async function applyLeadReview(db, { decision, email, fingerprint }) {
  const rule = await db.prepare('SELECT decision FROM lead_rules WHERE email = ?').bind(email).first();
  if (rule?.decision === 'block') return { classification: 'SPAM', reason: 'blocklisted_sender' };
  if (decision.classification !== 'REVIEW_REQUIRED') return decision;
  if (rule?.decision === 'allow' && decision.reason !== 'classification_override_attempt') {
    return { classification: 'QUALIFIED_CLIENT', reason: 'allowlisted_sender' };
  }
  const prior = await db.prepare(
    'SELECT r.decision FROM lead_reviews r JOIN lead_settings s ON s.id = 1 ' +
    'WHERE r.fingerprint = ? AND r.created_at >= ? - s.retention_days * 86400000 ' +
    'AND r.decision IS NOT NULL ORDER BY r.decided_at DESC LIMIT 1',
  ).bind(fingerprint, Date.now()).first();
  if (prior?.decision === 'approve') return { classification: 'QUALIFIED_CLIENT', reason: 'approved_submission' };
  if (prior?.decision === 'reject') return { classification: 'SPAM', reason: 'rejected_submission' };
  return decision;
}
