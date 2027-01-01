# Language review

The companion ledger inventories all language chapter resources with content hashes. Its unverified statuses remain open for source-based review.

The French shopping lesson was compared in part with Entre Jeunes I, lesson 8, pp. 96–101. The textbook demonstrates *en* with partitive and indefinite noun phrases and retains quantities. The explanation was expanded across editions. This is a partial topic check, and does not establish full syllabus coverage.

The CBSE 2026–27 language circular identifies Kaveri for Class IX English R1/R2. The user's school preparatory portions explicitly identify Beehive and Moments. Keep school-portion resources available and distinguish the legacy textbooks from the current CBSE course.

Sources: [Entre Jeunes I](https://cbsefrench.com/cbseResources/gradesIX_X/entreJeunes1/00EntreJeunes1_FullBook.pdf#page=105), [CBSE language circular](https://cbseacademic.nic.in/web_material/Notifications/2026/40_Notification_2026.pdf), [CBSE curriculum](https://cbseacademic.nic.in/curriculum_2027.html).

## Additional partial checks

NCERT's Bhasha Sangam excerpt confirms the opening details of My Childhood and
The Adventures of Toto. These excerpts do not verify the complete narratives.
British Council articles and reported-question guidance were compared with the
guided English grammar note. The note now includes zero-article examples and
a reported question with the correct statement word order.

The Kannada question generator previously supplied the written-question answer
as feedback for an unrelated MCQ. The MCQs now have question-specific feedback.
Language and grammar written-response criteria were also made specific to each
prompt. These changes have regression tests. Full textbook verification of
the Kannada, Hindi, Sanskrit and literature question answers remains pending.

Further references: [British Council articles](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the), [reported questions](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-questions), [NCERT excerpts](https://www.ncert.nic.in/pdf/notice/BhashaSangamMazineIV.pdf).

## Expanded source comparisons

The CBSE Manika 2022 textbook was checked for selected narrative and verse details
in Patheyam, Vijayatam Swadeshah, Vidyaya Bhanti Sadgunah, Karmana Yati
Samsiddhim, Tat Tvam Asi, Tarave Namo'stu, Na Dharmavriddheshu Vayah
Samikshyate and Kavayami Vayami Yami. Corrections add named characters,
specific events and verse examples across the chapter and edition files.
The source was the [CBSE Manika PDF](https://cbseacademic.nic.in/web_material/publication/Sanskrit-Manika_2022-IX.pdf).
These checks cover selected passages, with full Sanskrit grammar and exercise
coverage still open.

A publicly hosted [Karnataka Class IX first-language Kannada textbook](https://cdn1.byjus.com/wp-content/uploads/2022/09/KSEEB-Class-9-Kannada-1st-Language-Textbook.pdf)
was compared for selected passages in Prajanishthe, the Radhakrishnan lesson,
Parivala, Nannase, Putta Hakki and Urida Baduku. Corrections add the actual
characters and imagery, including Durgappa's role. Matching the exact school
edition and checking all exercises remain open.

Selected details in the Hindi guest, Raman, Agnipath, New Areas, Hands and
Library notes were compared with NCERT textbook material. The chapter-specific
NCERT links are included in the chapter references. The ledger records these
checks as partial because complete exercise and grammar verification is open.

Selected Beehive passages were compared for Sound of Music, Truly Beautiful
Mind, My Childhood, Reach for the Top, Wind, Rain on the Roof, Legend of the
Northland and On Killing a Tree. The school portion specifically names Santosh
Yadav, so Maria Sharapova is labelled additional reading.

The Entre Jeunes contents were mapped for French lessons 9–12. Missing
comparative, superlative, stressed-pronoun, interrogative and relative-expression
examples were added along with a Senegal study prompt. This check covers listed
objectives, with full lesson exercises still open.

## Supplementary reader and language skills

The [NCERT Moments textbook copy](https://schorbit.com/hub-downloads/class-9/english/books/class-9-english-book-moments-2026-27.pdf)
was compared for selected events and endings in The Adventures of Toto, The Happy
Prince, The Last Leaf and The Beggar. The study and reviewed tiers now include
specific events, objects and outcomes. Exact full exercise coverage remains open.

The [CBSE Class IX English assessment material](https://cbseacademic.nic.in/web_material/publication/English%20-%20Language%20and%20Literature%20%28Class%20IX%29.pdf)
was used to check writing assessment dimensions and reading tasks. Original models
now cover the school’s requested writing formats, and original discursive and
case-based passages include worked answers. School-specific marking and word
limits still require confirmation.

The [British Council reported-speech reference](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/reported-speech)
and modal reference informed worked grammar examples. In the 300-card deck,
questions 121–140 were missing complete predicates or clear verb choices.
Questions 252, 253, 255, 256 and 259 had time-reference answers inconsistent with
the stated reporting date. These were corrected with regression checks for the
time-reference items. The remaining deck answers require further review.

## Moments narrative evidence

The four school-prescribed Moments stories were checked against the complete
NCERT 2025–26 chapter copies: [Toto](https://files.supercop.in/ncert-books/2025/class9/iemo102.pdf),
[The Happy Prince](https://files.supercop.in/ncert-books/2025/class9/iemo105.pdf),
[The Last Leaf](https://files.supercop.in/ncert-books/2025/class9/iemo107.pdf)
and [The Beggar](https://files.supercop.in/ncert-books/2025/class9/iemo109.pdf).
The academic, revision and recall editions now identify specific events,
objects, endings and interpretive evidence. Two redundant written questions
were replaced with distinct questions about the railway exchange and the
delayed revelation in The Last Leaf. The latter distinguishes hope in the
story from a medical cure for pneumonia.

The checks cover narrative accuracy and selected interpretation, not every
textbook exercise or exact equivalence to the school edition. The ledger
therefore retains partial status. Run `python scripts/content/expand-moments-review.py`
to reapply the source supplements and refresh their hashes. Run
`node --test tests/moments-review.test.mjs` to check the 12 source hashes and
the 12 linked questions.

## Beehive prose narrative evidence

The four prescribed prose families were compared with the
[NCERT Beehive Class IX textbook copy](https://talktomeindia.org/wp-content/uploads/2020/05/NCERT-Class-IX-English-Textbook-Beehive.pdf).
The review covers named people, sequence, dates, incidents and selected
interpretations in The Sound of Music, A Truly Beautiful Mind, My Childhood
and Reach for the Top. The last family labels Maria Sharapova as additional
reading because the school portion names Santosh Yadav. All three study
tiers have specific evidence and retrieval cues. The full textbook exercises
and equivalence to the school edition remain unverified.

Run `python scripts/content/expand-beehive-prose-review.py` to reapply the
supplements and refresh the corresponding partial-review ledger hashes.
