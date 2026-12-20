// SupportIQ's ticket triage, rebuilt in JavaScript: the same cleaning, the same trained
// weights for intent, and the same word lists for mood and priority.

const WORD = '[\\p{L}\\p{N}_]'

export function normalize(text) {
  return text
    .normalize('NFKC')
    .replace(/https?:\/\/\S+|www\.\S+/g, ' URL ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Single words and neighbouring pairs, the way scikit-learn's TfidfVectorizer reads them
function termCounts(text) {
  const plain = text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
  const words = plain.match(new RegExp(`${WORD}{2,}`, 'gu')) ?? []
  const counts = new Map()
  words.forEach((word, i) => {
    const terms = i + 1 < words.length ? [word, `${word} ${words[i + 1]}`] : [word]
    for (const term of terms) counts.set(term, (counts.get(term) ?? 0) + 1)
  })
  return counts
}

// The phrases from a list that appear in the text as whole words
function matches(text, phrases) {
  return phrases.filter((phrase) => new RegExp(`(?<!${WORD})${phrase}(?!${WORD})`, 'iu').test(text))
}

export function triage(model, ticket) {
  const text = normalize(ticket)

  // TF-IDF, scaled to length 1
  const known = [...termCounts(text)]
    .filter(([term]) => Object.hasOwn(model.terms, term))
    .map(([term, count]) => {
      const [idf, ...weights] = model.terms[term]
      return { term, value: count * idf, weights }
    })
  const length = Math.hypot(...known.map((k) => k.value)) || 1

  // Logistic regression: one score per intent, turned into probabilities
  const scores = model.classes.map((_, c) =>
    known.reduce((sum, k) => sum + (k.value / length) * k.weights[c], model.intercept[c]),
  )
  const highest = Math.max(...scores)
  const winner = scores.indexOf(highest)
  const total = scores.reduce((sum, score) => sum + Math.exp(score - highest), 0)

  const positive = matches(text, model.positive)
  const negative = matches(text, model.negative)
  const urgent = matches(text, model.urgent)
  const sentiment =
    positive.length > 0 === negative.length > 0 ? 'neutral' : positive.length > 0 ? 'positive' : 'negative'

  return {
    category: model.classes[winner],
    confidence: 1 / total,
    sentiment,
    priority: urgent.length > 0 ? 'high' : sentiment === 'negative' ? 'medium' : 'low',
    // What each answer was based on
    clues: known
      .filter((k) => k.weights[winner] > 0)
      .sort((a, b) => b.value * b.weights[winner] - a.value * a.weights[winner])
      .slice(0, 3)
      .map((k) => k.term),
    moodWords: [...positive, ...negative],
    urgentWords: urgent,
    recognised: known.length > 0,
  }
}
