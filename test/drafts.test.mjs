import assert from 'node:assert/strict';
import test from 'node:test';
import { consultation } from '../node/consultation.mjs';
import { GET } from '../app/api/consultation/route.js';
import { receive } from '../express/receive.mjs';

test('a fresh form shows the phone question only on the phone branch', () => {
  const { form, format } = consultation();
  assert.equal(format, 'messagio.form.v1');
  const [method, phone] = form.fields;
  assert.equal(method.type, 'select');
  assert.equal(phone.show_if.key, method.key);
  assert.equal(phone.show_if.value, '전화');
  assert.ok(method.options.includes('전화') && method.options.includes('방문'));
  assert.equal(phone.page_break, true);
  assert.equal(phone.required, true);
  assert.equal(phone.maps_to, 'none');
  method.options.pop();
  assert.ok(consultation().form.fields[0].options.includes('방문'));
});

test('Next.js returns the same editable JSON without any credentials', async () => {
  const response = await GET();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), consultation());
});

test('webhook handling verifies original bytes before parsing', () => {
  const body = Buffer.from('{ "event": "example" }');
  const headers = { 'content-type': 'application/json' };
  const verify = (input) => input.payload === body && input.headers === headers;
  const secret = 'test-only';
  assert.equal(receive(body, headers, secret, verify), 204);
  assert.equal(receive(Buffer.from('{'), headers, secret, verify), 401);
  assert.equal(receive(Buffer.from('{'), headers, secret, () => true), 400);
  assert.equal(receive(body, headers, '', verify), 503);
  assert.equal(receive(body, headers, secret, () => { throw Error(); }), 503);
  assert.equal(receive({}, headers, secret, verify), 415);
});
