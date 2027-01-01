#!/usr/bin/env python3
"""Publish scoped, original Grade IX employability study additions."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
CURRICULUM = "https://cbseacademic.nic.in/web_material/Curriculum27/Sec/EmployabilitySkills_IX.pdf"
TEXTBOOK = "https://cbseacademic.nic.in/web_material/Curriculum21/publication/secondary/Employability_Skills_IX.pdf"
LESSONS = {
 "self-management": {
  "unit": 2,
  "academic": """## Recognising strengths and areas for growth

Self-management involves organising behaviour and responding thoughtfully to tasks and challenges. A strength is something you can demonstrate in a situation. An area for growth is a skill you can practise. Use evidence such as a completed task or constructive feedback. Confidence can be influenced by social, cultural and physical circumstances. Avoid judging a person’s ability from appearance or background.

## Planning a manageable task

List the task, its deadline and the steps needed. Decide which step matters most, schedule time and review the result. A specific, measurable goal makes progress visible. Breaks, sleep and support can help when pressure builds. Ask a trusted adult for help when stress feels difficult to manage.

## Worked situation

A learner has three days to prepare a presentation. On day one they choose a topic and collect sources. On day two they draft and practise. On day three they check the timing and revise. If the practice runs long, they shorten the less important material and practise again.

## Explain your decision

A learner who finds speaking difficult can practise a short explanation with a supportive peer. Feedback on clarity gives a concrete next step. Helping a group with a shared task can also build confidence through participation.""",
  "revision": """## Self-management review

- Identify a strength using a real example and choose one skill to improve.
- Set a specific goal, schedule the steps and review progress.
- Social, cultural and physical circumstances can influence confidence. Respect individual differences.
- If pressure becomes difficult, take a break and seek support.

**Application** · A three-day presentation plan needs preparation, practice and a final timing check.""",
  "recall": """## Retrieve without looking

- What evidence could show a personal strength?
- How can you make a study goal measurable?
- What can you change if a practice presentation runs long?

**Check** · Use a completed task or feedback. Set a count or deadline. Shorten or reorganise the presentation and practise again.""",
 },
 "ict": {
  "unit": 3,
  "academic": """## The information cycle

ICT includes tools for creating, processing, storing and communicating information. A phone, computer, radio and email serve different purposes. A keyboard inputs text, a processor executes instructions, and a screen displays output. A network can carry information between devices.

## Components and their roles

The CPU executes instructions. RAM holds working data and instructions while programs run and usually loses its contents when power is removed. ROM is non-volatile memory used for fixed or infrequently changed instructions. Storage devices retain files without power. The motherboard connects components. Hardware is the physical equipment. Software consists of programs and instructions.

## Safe everyday use

Save work with meaningful file names and a backup. Check recipients and attachments before sending an email. Use unique passwords and multi-factor authentication where available. Lock an unattended device and review sharing permissions. A file extension can indicate the file format, although renaming an extension does not convert the file.

## Worked situation

A group edits a report. Give editors permission to edit and readers permission to view. Save a dated backup. If a message asks for a password through an unexpected link, verify the request through a trusted channel before acting.""",
  "revision": """## ICT review

- Input devices collect data. Output devices present results.
- CPU executes instructions, RAM holds working data, and storage retains files.
- Hardware is equipment. Software is a program or set of programs.
- Check recipients, permissions and backups when sharing a report.""",
  "recall": """## Retrieve without looking

- How does RAM differ from long-term storage?
- Is a keyboard hardware or software?
- What should you check before sharing a file?

**Check** · RAM holds working data; storage retains files. A keyboard is hardware. Check recipients and access permissions.""",
 },
 "entrepreneurship": {
  "unit": 4,
  "academic": """## Types of business

A manufacturing business makes goods, such as notebooks. A service business performs an activity for a customer, such as repairing a bicycle. A hybrid business combines goods and services, such as selling and fitting bicycle parts. A local business can involve more than one activity.

## Entrepreneurship and uncertainty

An entrepreneur identifies an opportunity, organises resources and takes responsibility for decisions. Planning includes the customer need, materials, costs, possible sales and risks. Communication, initiative and willingness to learn help when a plan needs adjustment. Rewards can include income and independence, but a venture can also lose money.

## Worked costing example

A student makes ten reusable notebooks. Materials cost ₹250 and other production costs total ₹100. Selling all ten at ₹50 each gives revenue of ₹500. Total costs are ₹350, so the simplified profit is ₹150. If only six sell, revenue is ₹300. Against the same ₹350 cost, the result is a ₹50 loss. This example assumes no further costs or revenue.

## Evaluate an idea

Ask potential customers what they need. Compare possible solutions and estimate costs before committing resources. Explain prices honestly and consider whether reused materials are safe and suitable.""",
  "revision": """## Entrepreneurship review

- Manufacturing makes goods. Services meet a need through an activity. Hybrid businesses combine both.
- Revenue is sales income. Profit is revenue minus relevant costs.
- Identify a customer need, estimate costs and consider risks.
- Ten notebooks at ₹50 yield ₹500. With ₹350 total costs, the simplified profit is ₹150.""",
  "recall": """## Retrieve without looking

- What makes a repair shop a service business?
- How is profit calculated?
- What happens if revenue is ₹300 and costs are ₹350?

**Check** · It performs repairs. Subtract relevant costs from revenue. The result is a ₹50 loss.""",
 },
 "green": {
  "unit": 5,
  "academic": """## Environment and society

An ecosystem includes living organisms and their physical surroundings. People depend on water, soil, energy and biodiversity. Pollution, habitat loss and excessive resource use can disturb these relationships. Conservation includes using resources responsibly and protecting habitats.

## Green economy and skills

A green economy seeks well-being while reducing environmental risks. Green skills include knowledge and practices that support resource efficiency and environmental protection. Reducing waste avoids unnecessary material use. Reusing an item extends its useful life. Recycling processes suitable waste into material that can be used again.

## Worked investigation

A class records electricity use of 100 kWh in one week and 85 kWh in the next. The decrease is 15 kWh, or 15% of the first week’s use. Before attributing the change to switching off unused lights, compare attendance, weather and other equipment use. A single comparison cannot establish the cause.

## Apply a conservation plan

Identify a resource, measure current use and choose an action. Record use again under comparable conditions. Consider whether the action creates a new environmental cost elsewhere. Present the results and suggest a next step.""",
  "revision": """## Green skills review

- Ecosystems connect organisms and their physical surroundings.
- Conservation protects resources and habitats through responsible use.
- Reduce, reuse and recycle describe different ways to manage materials.
- A change from 100 kWh to 85 kWh is a 15 kWh decrease. Check other conditions before explaining its cause.""",
  "recall": """## Retrieve without looking

- How does reuse differ from recycling?
- What is a baseline in a conservation investigation?
- Why compare similar conditions?

**Check** · Reuse extends an item's use. A baseline is the initial measurement. Other changes can affect the result.""",
 }
}


def main():
    records = []
    for slug, lesson in LESSONS.items():
        folder = ROOT / "content/editions" / f"grade-9-ai-{slug}-reviewed"
        for tier in ("academic", "revision", "recall"):
            rid = f"grade-9-ai-{slug}-reviewed-grid-{tier}"
            dest = ROOT / "content/chapters" / (rid + ".md")
            front, content = dest.read_text().split("---", 2)[1:]
            marker = "<!-- GRID employability depth -->"
            if marker in content:
                content = content.split(marker)[0].rstrip()
            addition = lesson[tier].strip()
            refs = f"\n\n## Review references\n\n- [CBSE Class IX employability curriculum, Unit {lesson['unit']}]({CURRICULUM})\n- [NCERT Employability Skills, Class IX]({TEXTBOOK})\n"
            body = content.rstrip() + "\n\n" + marker + "\n\n" + addition + refs
            raw = "---" + front + "---" + body
            dest.write_text(raw)
            (folder / (tier + ".md")).write_text(body.lstrip())
            records.append({
                "resourceId": rid, "sha256": hashlib.sha256(raw.encode()).hexdigest(),
                "academicStatus": "partial-source-review", "sourceEvidence": [CURRICULUM, TEXTBOOK],
                "sourceReview": f"Selected Unit {lesson['unit']} outcomes, worked examples and tier consistency checked. School-specific exercises and all pre-existing claims remain unverified."
            })
    (ROOT / "docs/qa/academic-excellence/employability-depth-ledger.json").write_text(
        json.dumps(records, ensure_ascii=False, indent=2) + "\n")
    print(f"Published {len(records)} scoped employability editions.")


if __name__ == "__main__":
    main()
