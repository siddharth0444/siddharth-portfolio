// Lab notes for each project, keyed by project id.
// Exactly one step per project has `risk` and `fix`: the place it could have gone wrong.
export const labNotes = {
  'credit-risk': {
    question: 'Which customers will miss next month’s payment, and who is worth flagging?',
    steps: [
      { title: '30,000 customers', detail: '6,000 locked away for the final test' },
      { title: 'Clean and decode', detail: 'Undocumented repayment codes worked out from the balances' },
      { title: 'Compare models', detail: 'Baseline, logistic regression, gradient boosting' },
      {
        title: 'Pick the threshold',
        risk: 'The usual 50% cut-off catches only 36% of defaulters.',
        fix: 'I set it by what each mistake costs instead. That gave 17%, which catches 72%.',
      },
      { title: 'Test once', detail: 'ROC-AUC 0.780, close to the 0.786 from cross-validation' },
      { title: 'Explain and audit', detail: 'Reasons for every score, plus a fairness check' },
    ],
    twist:
      'Theory and data agreed. If a missed defaulter costs 5× a false alarm, the maths says to flag anyone above 1 in 6, about 17%. The training data landed on 17% by itself, a good sign that the probabilities can be trusted.',
    limits: [
      'It learned from one bank in Taiwan in 2005. It would need retraining before any real use.',
      'The 5× cost is my assumption. A bank would use its own numbers.',
      'It only looks one month ahead.',
      'False alarms aren’t equal across groups: 28% for graduate school, 41% for high school.',
    ],
  },
  'air-quality': {
    question: 'Did the 2020 lockdown really clean India’s air, or was it getting cleaner anyway?',
    steps: [
      { title: '26 cities, 2015–2020', detail: 'Daily government pollution readings' },
      {
        title: 'Check the sensors',
        risk: 'Ahmedabad ranked as more polluted than Delhi.',
        fix: 'Its CO readings were 10–40× every other city’s, then fell 10× within a week. That’s a faulty sensor, so I removed them.',
      },
      { title: 'Keep comparable cities', detail: 'At least 80% of days present, with a stable 2019 baseline' },
      { title: 'Compare the changes', detail: '2020 vs 2019, before and during lockdown' },
      { title: 'Measure the uncertainty', detail: 'Resampled in whole weeks, because nearby days are alike' },
      { title: 'Try to break it', detail: 'NO₂ stayed between −37% and −43% under every other choice' },
    ],
    twist:
      'The obvious comparison overstates the effect. Early 2020 was already cleaner than early 2019, before lockdown began. Comparing the lockdown weeks directly shows NO₂ down 45%. The corrected figure is 39%.',
    limits: [
      'It doesn’t adjust for weather. Rain and wind clean the air too, so that’s the next thing to add.',
      '2019 is the only comparison year, because most cities have no usable data before 2018.',
      'The NO₂ result rests on 12 cities. The direction is clear, but it isn’t a precise national figure.',
    ],
  },
  deckhand: {
    question: 'Can I text my Mac a job and trust it not to do something I’d regret?',
    steps: [
      { title: 'Text from the iPhone', detail: 'Paired by QR code over the same Wi-Fi' },
      { title: 'Claude picks a step', detail: 'List, read, write, move, run or open' },
      { title: 'Ask the human', detail: 'Writing, moving and commands wait for Approve. No answer in 5 minutes means no' },
      {
        title: 'Check the file path',
        risk: 'The AI could ask for a file outside its folder, directly or through a shortcut.',
        fix: 'Every path is traced to its real location and refused if it leaves the folder. Tests cover both tricks.',
      },
      { title: 'Do it, report back', detail: 'Live progress on both screens' },
    ],
    twist:
      'One failed request could have broken every request after it. If the chat history keeps an action without its result, the next request to Claude fails too. So a failed turn is rolled back completely.',
    limits: [
      'The phone and the Mac have to be on the same Wi-Fi.',
      'Once you approve a shell command, it can reach beyond the folder. Read it before you tap.',
      'Opening apps and links doesn’t ask first.',
      'Without a Claude API key, it runs in a demo mode that knows only a few phrases.',
    ],
  },
  supportiq: {
    question: 'Can a support team spot what’s urgent without reading every ticket first?',
    steps: [
      {
        title: 'Synthetic tickets',
        risk: 'Made-up tickets don’t read like real customers, so a high score would prove little.',
        fix: 'I don’t quote an accuracy figure yet. Human-labelled tickets come first.',
      },
      { title: 'Clean the text', detail: 'The same steps for training and live tickets' },
      { title: 'Predict the intent', detail: 'TF-IDF with logistic regression' },
      { title: 'Score the mood', detail: 'A small list of positive and negative words' },
      { title: 'Set the priority', detail: 'Plain rules, no model' },
      { title: 'Serve it', detail: 'FastAPI for single tickets or a CSV, Streamlit to explore' },
    ],
    twist:
      'Priority isn’t machine learning, on purpose. It’s a short set of rules, so a support agent can check exactly why a ticket was flagged.',
    limits: [
      'It hasn’t been tested on real tickets yet.',
      'Mood and priority only know the words on their lists. “App crashes every time I open checkout” comes out as neutral and low priority.',
      'The mood score doesn’t understand sarcasm, context or other languages.',
      'Priority is a rule of thumb, so a person should make the final call.',
    ],
  },
}
