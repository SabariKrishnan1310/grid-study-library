#!/usr/bin/env python3
"""Publish original guided English grammar exercises with reasoned answers."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
TOPICS = [
 ("Modals", "Choose the modal from the intended meaning. Must not prohibits an action, while need not says it is unnecessary.", [
  ("The laboratory rules prohibit eating. Complete: You ___ eat here.", "must not", "The rule prohibits eating. Need not would make it optional."),
  ("The bus is possibly late. Rewrite using might.", "The bus might be late.", "Might expresses possibility and is followed by the base form be."),
  ("Correct: She can solves the puzzle.", "She can solve the puzzle.", "A modal is followed by the base form solve.")]),
 ("Tenses", "Identify the time relationship before choosing the verb form. A past perfect can place one event before another past event.", [
  ("When we arrived, the film already ___ (begin). Use the past perfect.", "had begun", "The beginning preceded our arrival. The past participle of begin is begun."),
  ("She usually ___ (walk) to school.", "walks", "Usually signals a routine, and the third-person singular present adds -s to walk."),
  ("Look! The children ___ (play) outside.", "are playing", "The activity is in progress now, so use the present continuous.")]),
 ("Editing", "Read the entire sentence, identify the error and preserve the intended meaning. Check agreement, tense, articles and spelling.", [
  ("Correct: The list of names are on the desk.", "The list of names is on the desk.", "The subject head is list, which is singular."),
  ("Correct: He has wrote the answer.", "He has written the answer.", "The present perfect uses has plus the past participle written."),
  ("Correct: We waited for a hour.", "We waited for an hour.", "Hour begins with a vowel sound because h is silent.")]),
 ("Subject–verb concord", "The verb agrees with the grammatical subject. Phrases following the subject can contain distracting nouns.", [
  ("Choose is or are: The boxes of chalk ___ empty.", "are", "Boxes is the plural subject head. Chalk does not control agreement."),
  ("Choose is or are: Each of the players ___ ready.", "is", "Each is singular in this construction."),
  ("Choose is or are: Either the teachers or the principal ___ coming.", "is", "In this either–or construction the nearer subject, principal, is singular.")]),
 ("Determiners", "Use many with plural countable nouns and much with uncountable quantities. A few and a little usually convey a positive amount.", [
  ("Choose much or many: How ___ time remains?", "much", "Time is uncountable in this use."),
  ("Choose much or many: How ___ notebooks are missing?", "many", "Notebooks is a plural countable noun."),
  ("Explain the difference between a few books and few books.", "A few means some books; few suggests fewer than expected.", "The article changes the usual implication about the quantity.")]),
 ("Reported speech", "Identify the speaker, listener and reporting time. Change pronouns and time expressions only when the context requires it. Reported questions use statement word order.", [
  ("A later report by the listener: Ria said to me, ‘I am ready.’", "Ria told me that she was ready.", "She refers to Ria. Was is a conventional backshift in a later report."),
  ("Report a question to you: He asked, ‘Where do you live?’", "He asked where I lived.", "The embedded question uses statement order and drops do-support."),
  ("Report a request: She said to me, ‘Please wait here.’ Assume the place has changed.", "She asked me to wait there.", "Asked plus object and to-infinitive reports the request. There reflects the changed place.")]),
 ("Articles", "Choose a or an by the next spoken sound. Use the for an identifiable referent and consider whether a general plural or uncountable noun needs an article.", [
  ("Choose a or an: ___ university.", "a", "University starts with the consonant sound /j/."),
  ("Choose a or an: ___ honest answer.", "an", "The h in honest is silent."),
  ("Complete: Water is essential to life. Does water need an article here?", "No article is needed.", "Water is an uncountable noun used in a general sense.")]),
]


def main():
    ledger = []
    refs = ("https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/modal-verbs",
            "https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/reported-speech",
            "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the")
    for tier in ("academic", "revision", "recall"):
        rid = "grade-9-english-grammar-guided-" + tier
        target = ROOT / "content/chapters" / (rid + ".md")
        front = target.read_text().split("---", 2)[1]
        parts = ["## Guided grammar " + {"academic": "workshop", "revision": "review", "recall": "retrieval practice"}[tier]]
        for title, rule, items in TOPICS:
            parts.extend(["## " + title, rule] if tier != "recall" else ["## " + title])
            for prompt, answer, reason in items:
                if tier == "academic":
                    parts.extend(["### Try it", prompt, "**Answer** · " + answer, "**Reason** · " + reason])
                elif tier == "revision":
                    parts.append("- **" + prompt + "** " + answer + " " + reason)
                else:
                    parts.append("- " + prompt + " **Check** · " + answer)
        parts.extend(["## Scope and references", "Original exercises aligned to the supplied Grade IX preparatory grammar list.",
                      "\n".join("- " + ref for ref in refs)])
        body = "---" + front + "---\n" + "\n\n".join(parts) + "\n"
        target.write_text(body)
        ledger.append({"resourceId": rid, "sha256": hashlib.sha256(body.encode()).hexdigest(),
                       "academicStatus": "partial-source-review", "sourceEvidence": list(refs),
                       "sourceReview": "Selected rules, 21 original answers and explanations reviewed against the cited grammar guidance. Full independent certification is pending."})
    (ROOT / "docs/qa/academic-excellence/english-grammar-guided-ledger.json").write_text(
        json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
