import { createHmac, randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import { formDraft, verifyWebhookSignature } from '@messagio/sdk';
import { consultation } from './consultation.mjs';
import { receive } from '../express/receive.mjs';

const draft = consultation();
assert.deepEqual(formDraft(draft.form), draft);
const secret = 'whsec_' + randomBytes(32).toString('base64url');
const body = Buffer.from('{ "event": "example" }');
const timestamp = String(Math.floor(Date.now() / 1000));
const signature = createHmac('sha256', secret).update(timestamp + '.').update(body).digest('hex');
const headers = { 'Msgmcp-Timestamp': timestamp, 'Msgmcp-Signature': 'v1=' + signature };
assert.equal(receive(body, headers, secret, verifyWebhookSignature), 204);
assert.equal(receive(Buffer.from('{}'), headers, secret, verifyWebhookSignature), 401);
console.log('Form draft validated. Verified original delivery and rejected modified bytes.');
