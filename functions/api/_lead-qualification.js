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

export async function storeLeadReview(env, { email, source, reason }) {
  if (!env.LEAD_PROTECTION_KV) throw new Error("Lead review storage unavailable");
  const id = crypto.randomUUID();
  const receivedAt = new Date().toISOString();
  await env.LEAD_PROTECTION_KV.put("review:" + id, JSON.stringify({ email, source, reason, receivedAt }), {
    expirationTtl: 30 * 24 * 60 * 60,
  });
}
