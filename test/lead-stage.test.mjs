import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest as contact } from '../functions/api/contact.js';
import { onRequest as intake } from '../functions/api/lead-intake.js';
const website='https://codex-lead-protection.meshieldfinancial-site.pages.dev';
const connect='https://codex-lead-protection.me-shield-connect.pages.dev';
function environment() {
 const decisions=[];
 const db={prepare(sql){ return { first:async()=>({retention_days:30}), bind(...args){ return { sql,args,first:async()=>sql.includes('RETURNING hits')||sql.includes('RETURNING key')?1:null,run:async()=>{} }; } }; },batch: async ([statement])=>{decisions.push(statement.args[1]);return [];} };
 return {decisions,db,env:{
   LEAD_STAGE_ENABLED:'true',LEAD_STAGE_WEBSITE_ORIGIN:website,LEAD_STAGE_CONNECT_ORIGIN:connect,
   LEAD_STAGE_DB:db,LEAD_STAGE_HASH_SECRET:'test-stage',LEAD_STAGE_TURNSTILE_SITE_KEY:'test-sitekey',LEAD_STAGE_TURNSTILE_SECRET:'test-stage',
   LEAD_PROTECTION_DB:{prepare(){assert.fail('production binding touched');}},
   LEAD_BACKUP_KV:{put(){assert.fail('production backup touched');}},
   MAKE_WEBHOOK_URL:'https://make.example.invalid',BREVO_FALLBACK_URL:'https://brevo.example.invalid',
   REFERRAL_LOG_SECRET:'test-production-referral',
 }};
}
for(const [handler,action,type,browserOrigin] of [[contact,'lead_contact','contact',website],[intake,'lead_connect','lead-intake',connect]]) {
 function req(message,origin=browserOrigin,host=website) {
  return new Request(host+'/api/'+type,{method:'POST',headers:{Origin:origin,'cf-connecting-ip':'192.0.2.8','content-type':'application/json'},body:JSON.stringify({first_name:'Jane',last_name:'Client',email:'jane@example.com',phone:'4075550175',state:'FL',service:'business',consent:true,turnstile_token:'test-token',message,referred_by:'test-referral'})});
 }
 test(type+' stage accepts genuine and stops commercial with no live fanout',async t=>{
  const {env,decisions}=environment();
  const calls=t.mock.method(globalThis,'fetch',url=>{
   assert.equal(url,'https://challenges.cloudflare.com/turnstile/v0/siteverify');
   return Response.json({success:true,hostname:new URL(browserOrigin).hostname,action});
  });
  const challenge=await handler({request:new Request(website+'/api/'+type+'?challenge=1',{headers:{Origin:browserOrigin}}),env});
  assert.equal(challenge.status,200);
  assert.equal((await challenge.json()).sitekey,'test-sitekey');
  assert.equal(challenge.headers.get('access-control-allow-origin'),browserOrigin);
  const qualified=await handler({request:req('I want to register my business'),env});
  assert.equal(qualified.status,200);
  assert.deepEqual(await qualified.json(),{ok:true,staged:true,submission_id:null});
  const denied=await handler({request:req('We offer merchant cash advances'),env});
  assert.equal(denied.status,200);
  assert.deepEqual(await denied.json(),{ok:true,submission_id:null});
  assert.deepEqual(decisions,['QUALIFIED_CLIENT','COMMERCIAL_SOLICITATION']);
  assert.equal(calls.mock.callCount(),2);
 });
 test(type+' stage rejects wrong host, wrong origin and no opt-in',async()=>{
  const {env,decisions}=environment();
  for(const [request,cfg] of [[req('I want to register my business',browserOrigin,'https://other.meshieldfinancial-site.pages.dev'),env],[req('I want to register my business','https://unrelated.example'),env],[req('I want to register my business'),{...env,LEAD_STAGE_ENABLED:'false'}]])assert.equal((await handler({request,env:cfg})).status,503);
  assert.deepEqual(decisions,[]);
 });
 test(type+' production delivery path still accepts real-intent fixture with mocked Make',async t=>{
  const {env,db,decisions}=environment();
  const target='https://meshieldfinancial.com';
  const make='https://make.example.invalid';
  const seen=[];
  t.mock.method(globalThis,'fetch',url=>{
   seen.push(url);
   if(url.endsWith('/siteverify'))return Response.json({success:true,hostname:'meshieldfinancial.com',action});
   assert.equal(url,make);return Response.json({ok:true});
  });
  const request=new Request(target+'/api/'+type,{method:'POST',headers:{Origin:target,'cf-connecting-ip':'192.0.2.8','content-type':'application/json'},body:JSON.stringify({first_name:'Jane',last_name:'Client',email:'jane@example.com',phone:'4075550175',state:'FL',service:'business',consent:true,turnstile_token:'test-token',message:'I want to register my business'})});
  const response=await handler({request,env:{LEAD_PROTECTION_DB:db,LEAD_PROTECTION_HASH_SECRET:'test-prod',LEAD_TURNSTILE_HOSTNAMES:'meshieldfinancial.com',LEAD_TURNSTILE_SECRET:'test-prod',MAKE_WEBHOOK_URL:make}});
  assert.equal(response.status,200);
  assert.equal((await response.json()).ok,true);
  assert.equal(seen.at(-1),make);
  assert.deepEqual(decisions,['QUALIFIED_CLIENT']);
 });
}

test('stage Siteverify failures return fixed diagnostics but production never does', async t => {
 const {env,db,decisions}=environment();
 t.mock.method(globalThis,'fetch',async(url,init)=>{
   assert.equal(url,'https://challenges.cloudflare.com/turnstile/v0/siteverify');
   return Response.json({notForClient:'private provider response'},{status:503,headers:{'CF-Error-Type':'1042'}});
 });
 const req=origin=>new Request(origin+'/api/contact',{method:'POST',headers:{Origin:origin,'cf-connecting-ip':'192.0.2.8','content-type':'application/json'},body:JSON.stringify({first_name:'QA',last_name:'Fixture',email:'fixture@example.com',state:'FL',service:'business',consent:true,turnstile_token:'fixture',message:'I want to register my business'})});
 const staged=await contact({request:req(website),env});
 assert.equal(staged.status,503);
 assert.deepEqual(await staged.json(),{ok:false,error:'verification_unavailable',diagnostic:'staging_siteverify_cf_1042'});
 assert.deepEqual(decisions,[]);
 const production=await contact({request:req('https://meshieldfinancial.com'),env:{LEAD_PROTECTION_DB:db,LEAD_TURNSTILE_HOSTNAMES:'meshieldfinancial.com',LEAD_TURNSTILE_SECRET:'fixture',LEAD_PROTECTION_HASH_SECRET:'fixture'}});
 assert.equal(production.status,503);
 assert.deepEqual(await production.json(),{ok:false,error:'verification_unavailable'});
});
test('legacy Connect route is unchanged on canonical Website but cannot write or fan out from preview', async t => {
 const { onRequest: legacy } = await import('../functions/api/intake.js');
 const outbound=t.mock.method(globalThis,'fetch',()=>assert.fail('outbound attempted'));
 const env=new Proxy({}, { get() { assert.fail('legacy preview accessed a binding'); } });
 const request=host=>new Request(host+'/api/intake',{method:'POST',headers:{'content-type':'application/json'},body:'{"company_website":"fixture"}'});
 for(const host of [website,'https://preview.meshieldfinancial-site.pages.dev']) {
   const result=await legacy({request:request(host),env});
   assert.equal(result.status,404);
 }
 for(const host of ['https://meshieldfinancial.com','https://www.meshieldfinancial.com']) {
   const result=await legacy({request:request(host),env:{}});
   assert.equal(result.status,200);
   assert.deepEqual(await result.json(),{ok:true,submission_id:null});
 }
 assert.equal(outbound.mock.callCount(),0);
});