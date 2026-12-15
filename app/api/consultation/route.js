import { consultation } from '../../../node/consultation.mjs';

export const runtime = 'nodejs';

export function GET() {
  return Response.json(consultation(), { headers: { 'Cache-Control': 'no-store' } });
}
