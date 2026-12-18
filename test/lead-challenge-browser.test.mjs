import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../lead-challenge.js', import.meta.url), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

function setup({ api, config = true, language = 'en' } = {}) {
 const events = {};
 const container = { dataset: { endpoint: '/api/contact', leadChallenge: 'lead_contact' }, textContent: '' };
 const script = { addEventListener: (name, cb) => { events[name] = cb; } };
 const timers = new Map();
 const calls = { fetch: 0, script: 0, render: 0, reset: 0 };
 const window = {};
 const env = {
  document: { querySelector: () => container, documentElement: { lang: language },
              createElement: () => script, head: { append(child) { assert.equal(child, script); calls.script++; } } },
  window, URL, AbortSignal, location: { href: 'https://fixture.example/contact' },
  setTimeout: (cb, ms) => { assert.equal(ms, 12000); timers.set(1, cb); return 1; },
  clearTimeout: timer => { timers.delete(timer); },
  fetch: async url => {
   calls.fetch++;
   assert.equal(url.href,'https://fixture.example/api/contact?challenge=1');
   return { ok: config, json: async () => ({ sitekey: 'fixture-public-sitekey' }) };
  },
 };
 function install() {
  window.turnstile = {
   ready(callback) { callback(); },
   render(el, opts) { calls.render++; calls.options = opts; assert.equal(el, container); return 'fixture-widget'; },
   getResponse(widget) { assert.equal(widget, 'fixture-widget'); return 'fixture-provider-token'; },
   reset(widget) { assert.equal(widget, 'fixture-widget'); calls.reset++; },
  };
 }
 if (api) install();
 runInNewContext(source, env);
 return { events, container, script, timers, calls, window, install };
}
test('provider onload and script event render once and require provider response', async () => {
 const t = setup();
 assert.equal(t.container.dataset.leadVerification,'loading_verification');
 assert.equal(t.window.leadChallenge.response(),'');
 assert.equal(t.calls.script,1);
 t.install();
 const mounting = t.window.renderLeadChallenge();
 t.events.load();
 await mounting;
 assert.equal(t.calls.fetch,1);
 assert.equal(t.calls.render,1);
 assert.equal(t.calls.options.sitekey,'fixture-public-sitekey');
 assert.equal(t.calls.options.action,'lead_contact');
 assert.equal(t.timers.size,0);
 t.calls.options.callback();
 assert.equal(t.container.dataset.leadVerification,'verified');
 assert.equal(t.window.leadChallenge.response(),'fixture-provider-token');
 t.window.leadChallenge.reset();
 assert.equal(t.container.dataset.leadVerification,'awaiting_verification');
 assert.equal(t.calls.reset,1);
});
test('native script load falls back to ready when the global callback is never invoked', async () => {
 const t = setup();
 t.install();
 t.events.load();
 await tick();
 assert.equal(t.calls.fetch,1);
 assert.equal(t.calls.render,1);
 assert.equal(t.container.dataset.leadVerification,'awaiting_verification');
});
test('an already-loaded API can initialize without injecting duplicate script', async () => {
 const t = setup({api:true});
 await tick();
 assert.equal(t.calls.script,0);
 assert.equal(t.calls.render,1);
});
test('load failure, missing API and config failure are bounded, localized and fail closed', async () => {
 let t = setup({language:'ht'});
 t.events.error();
 assert.match(t.container.textContent,/rafrechi/);
 assert.equal(t.container.dataset.leadVerification,'script_unavailable');
 assert.equal(t.window.leadChallenge.response(),'');
 t = setup();
 t.events.load();
 t.timers.get(1)();
 assert.equal(t.container.dataset.leadVerification,'script_timed_out');
 t.install();
 await t.window.renderLeadChallenge();
 assert.equal(t.calls.fetch,0);
 assert.equal(t.calls.render,0);
 t = setup({api:true,config:false});
 await tick();
 assert.equal(t.container.dataset.leadVerification,'configuration_unavailable');
 assert.equal(t.calls.render,0);
 assert.equal(t.window.leadChallenge.response(),'');
});

test('a provider bootstrap ready() throw waits for official onload without losing verification', async () => {
 const t = setup();
 t.install();
 t.window.turnstile.ready = () => { throw new Error('fixture bootstrap API is not ready'); };
 t.events.load();
 assert.equal(t.container.dataset.leadVerification,'provider_bootstrapping');
 assert.equal(t.timers.size,1);
 assert.equal(t.window.leadChallenge.response(),'');
 assert.equal(t.calls.render,0);
 t.install();
 await t.window.renderLeadChallenge();
 assert.equal(t.calls.render,1);
 assert.equal(t.calls.fetch,1);
 assert.equal(t.timers.size,0);
 assert.equal(t.window.leadChallenge.response(),'fixture-provider-token');
});
test('a bootstrap stub that never reaches onload reaches the bounded timeout', () => {
 const t = setup();
 t.install();
 t.window.turnstile.ready = () => { throw new Error('fixture bootstrap API is not ready'); };
 t.events.load();
 t.timers.get(1)();
 assert.equal(t.container.dataset.leadVerification,'script_timed_out');
 assert.equal(t.window.leadChallenge.response(),'');
 assert.equal(t.calls.render,0);
});