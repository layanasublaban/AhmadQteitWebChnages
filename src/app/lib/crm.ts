/**
 * CRM hookup for the "Book a session" form.
 *
 * Paste the webhook URL in `endpoint` (Zapier, Make, HubSpot, or your own API).
 * While it is empty the form runs in preview mode: nothing is sent, and the
 * exact payload the CRM would receive is shown on screen.
 */
export const CRM_CONFIG = {
  endpoint: '',
  /** score >= A -> tier A, score >= B -> tier B, otherwise tier C */
  tiers: { A: 9, B: 6 },
  /** long answers earn one extra point each */
  longText: { challenge: 80, why: 60 },
};

export interface ApplicationPayload {
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  experience: string;
  goal: string;
  markets: string;
  hours_per_week: string;
  challenge: string;
  why_you: string;
  consent: true;
  score: number;
  tier: 'A' | 'B' | 'C';
  submitted_at: string;
  source: 'dr-ahmad-qteit-landing';
}

export function tierFor(score: number): 'A' | 'B' | 'C' {
  return score >= CRM_CONFIG.tiers.A ? 'A' : score >= CRM_CONFIG.tiers.B ? 'B' : 'C';
}

export async function sendToCrm(data: ApplicationPayload): Promise<void> {
  const res = await fetch(CRM_CONFIG.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(String(res.status));
}
