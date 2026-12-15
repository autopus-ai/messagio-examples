// A diagnostic receiver. For production, durably enqueue a verified event before acknowledging it.
export function receive(payload, headers, secret, verify) {
  if (!Buffer.isBuffer(payload)) return 415;
  if (!secret) return 503;
  try {
    if (!verify({ payload, headers, secret })) return 401;
  } catch {
    return 503;
  }
  try {
    JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(payload));
    return 204;
  } catch {
    return 400;
  }
}
