"""Export SupportIQ's trained intent model as JSON for the "Try a ticket" demo.

Run it with the supportiq repo's Python environment, after training the model there:

    python scripts/generate_demo_data.py && python -m supportiq.train   # in the supportiq repo
    python scripts/build-supportiq-model.py path/to/supportiq-customer-support-intelligence

It also saves the Python model's answers to a few tickets. The tests check that the JavaScript
version gives the same ones.
"""

import json
import sys
from pathlib import Path

if len(sys.argv) != 2:
    sys.exit("Pass the path to the supportiq-customer-support-intelligence repo.")

sys.path.insert(0, sys.argv[1])
from supportiq.inference import TicketPredictor  # noqa: E402
from supportiq.rules import NEGATIVE_TERMS, POSITIVE_TERMS, URGENT_TERMS  # noqa: E402

DATA = Path(__file__).resolve().parent.parent / "src" / "assets" / "data"

TICKETS = [
    "Charged twice for my order, need refund asap",
    "How do I update the email on my account?",
    "The app crashes when I open checkout, fix asap",
    "App crashes every time I open checkout",
    "Where is my package? Tracking has not moved in three days",
    "The item arrived damaged and I am disappointed",
    "I can't access my account right now!",
    "Thanks, the replacement is perfect",
    "Great, another broken update. Love it.",
    "URGENT: fraud on my card, call me immediately",
    "I have been locked\nout   since Monday",
    "See https://example.com/help for the invoice",
    "My café order never arrived, très disappointed",
    "badly goodness refunds",
    "Ｒｅｆｕｎｄ my payment",
    "hello",
    "zzz qqq",
    "?!",
    "मुझे रिफंड चाहिए",
    "I want to know if this feature is available in size 10",
]

predictor = TicketPredictor()
if predictor.pipeline is None:
    sys.exit("Train the model in the supportiq repo first.")
tfidf, classifier = predictor.pipeline.named_steps["tfidf"], predictor.pipeline.named_steps["classifier"]


def short(values):
    return [round(float(value), 4) for value in values]


model = {
    "classes": [str(name) for name in classifier.classes_],
    "intercept": short(classifier.intercept_),
    # Each word or word pair: [idf, then one weight per class]
    "terms": {
        term: short([tfidf.idf_[i], *classifier.coef_[:, i]]) for term, i in sorted(tfidf.vocabulary_.items())
    },
    "positive": sorted(POSITIVE_TERMS),
    "negative": sorted(NEGATIVE_TERMS),
    "urgent": sorted(URGENT_TERMS),
}
answers = [{"text": text, **predictor.predict(text)} for text in TICKETS]

for name, content in (("supportiq-model.json", model), ("supportiq-answers.json", answers)):
    (DATA / name).write_text(json.dumps(content, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {name}")
