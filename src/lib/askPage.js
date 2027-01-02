// The hero's tiny agent: reads a request and picks one tool call for the page to run.
// Plain word rules, no AI model, so the same words always give the same answer.

export const papers = {
  plain: '#f6f4ee',
  pink: '#ffe1ea',
  mint: '#dcf3e7',
  yellow: '#fbeebf',
  blue: '#dfe6ff',
}

const colourWords = { plain: ['plain', 'normal', 'reset', 'undo'], pink: ['pink'], mint: ['mint', 'green'], yellow: ['yellow'], blue: ['blue'] }

const projectWords = {
  deckhand: ['deckhand', 'agent', 'iphone', 'mac'],
  shop: ['shop', 'store', 'payment', 'payments', 'checkout', 'razorpay'],
  'credit-risk': ['credit', 'bank', 'risk'],
  supportiq: ['supportiq', 'ticket', 'tickets'],
  'air-quality': ['air', 'pollution', 'lockdown'],
}

const sectionWords = {
  experience: ['experience', 'internship', 'internships'],
  education: ['education', 'degree', 'college', 'certificates', 'certifications'],
  projects: ['projects', 'project', 'work'],
  about: ['about', 'skills'],
}

const emailWords = ['email', 'mail', 'hire', 'contact', 'message']
const noWords = ['not', 'never', 'dont']

export function pickTool(request) {
  const words = request.toLowerCase().replace(/['’]/g, '').match(/[a-z]+/g) ?? []
  const said = (list) => list.some((word) => words.includes(word))
  const find = (table) => Object.keys(table).find((key) => said(table[key]))

  if (said(noWords)) return null // “don’t make it pink” must not turn the page pink

  // The only tool that reaches outside the page, so it's the only one that asks first
  if (said(emailWords)) return { tool: 'write_email', args: { to: 'Siddharth' }, asksFirst: true }

  const color = find(colourWords)
  if (color) return { tool: 'set_paper', args: { color } }

  const project = find(projectWords)
  if (project) return { tool: 'open_project', args: { id: project } }

  const section = find(sectionWords)
  if (section) return { tool: 'go_to', args: { section } }

  return null
}

export const showCall = ({ tool, args }) =>
  `${tool}({ ${Object.entries(args).map(([key, value]) => `${key}: "${value}"`).join(', ')} })`
