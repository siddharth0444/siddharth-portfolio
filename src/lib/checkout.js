// The checks ourstrangetown.com makes before it hands over a file, in the same order.
// The first one that fails ends the request, so nothing after it runs.

const LINK_DAYS = 30
const files = { playbook: ['playbook'], upgraded: ['playbook', 'guide'] }

export const checks = [
  { id: 'signature', label: 'The signature is real', passes: (r) => r.signed },
  { id: 'age', label: `The link is under ${LINK_DAYS} days old`, passes: (r) => r.days < LINK_DAYS },
  { id: 'paid', label: 'Razorpay says it was paid in full', passes: (r) => r.paid },
  { id: 'refund', label: 'The money wasn’t sent back', passes: (r) => !r.refunded },
  { id: 'version', label: 'The file is in what they bought', passes: (r) => files[r.bought].includes(r.wants) },
]

const honest = { signed: true, days: 0, paid: true, refunded: false, bought: 'playbook', wants: 'playbook' }

export const attempts = [
  { label: 'Pay normally', request: honest, answer: 'Each PDF gets the buyer’s email printed on it.' },
  { label: 'Fake a payment', request: { ...honest, signed: false, paid: false }, answer: 'Only Razorpay and the server know the secret that makes a real signature.' },
  { label: 'Edit the link', request: { ...honest, signed: false, wants: 'guide' }, answer: 'Changing one letter of a link breaks its signature.' },
  { label: 'Use an old link', request: { ...honest, days: 31 }, answer: 'The buyer can get a new link with their payment ID and email.' },
  { label: 'Refund, then download', request: { ...honest, days: 2, refunded: true }, answer: 'The server asks Razorpay every time, so a refund counts straight away.' },
  { label: 'Take extra files', request: { ...honest, wants: 'guide' }, answer: 'That file is only in the upgraded version.' },
]

export function runChecks(request) {
  const failed = checks.findIndex((check) => !check.passes(request))
  return {
    open: failed === -1,
    results: checks.map(({ id, label }, i) => ({
      id,
      label,
      result: failed === -1 || i < failed ? 'pass' : i === failed ? 'fail' : 'skipped',
    })),
  }
}
