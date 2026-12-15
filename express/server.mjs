import express from 'express';
import { verifyWebhookSignature } from '@messagio/sdk';
import { receive } from './receive.mjs';

const app = express();
// Preserve the original bytes. Mount before any JSON middleware.
app.post('/webhooks/messagio', express.raw({ type: 'application/json', limit: '1mb', inflate: false }),
  (req, res) => {
    const status = receive(req.body, req.headers, process.env.MESSAGIO_WEBHOOK_SECRET, verifyWebhookSignature);
    res.status(status).end();
  });
app.listen(3001, '127.0.0.1', () => console.log('Listening on http://127.0.0.1:3001'));
