# বিজ্ঞান ল্যাব for SSC: the plan (2026-12-06)

Supersedes the audience in `docs/PLAN.md` (HSC first). The engine, rules and design in PLAN.md and DESIGN.md still apply.

## The mission, in one line each
1. An SSC Science student (Class 9–10) searches a topic and lands here.
2. They understand the chapter here, without the textbook and without a private tutor.
3. They practise on real board questions and see how ready they are.
4. They trust B&B enough to buy the SSC science course on bandb.academy.

The site is free. The course is the business. Every page is judged by two questions: did the student understand, and did they take one step towards the course?

## Audit: where the site stands today (QA and review on 2026-12-06)

| Area | State | Verdict for SSC |
|---|---|---|
| Engine (3D shell, sliders, tours, quiz, reading pages, build, checks) | Works. 19 scenes stress-tested, 0 errors, 60 pages, 0 broken links, no sideways scroll at 375px | **Keep.** This is the expensive part and it is done |
| Audience | HSC chapters on the home page; text and maths at HSC level | **Wrong level.** Even the 6 scenes tagged SSC teach HSC ideas (cross product, projectile range formula) |
| Coverage | 19 single-idea scenes, 1 per chapter at most | **Far from "replace the book".** A tutor covers every topic of a chapter in order |
| Search | Pages titled with HSC chapter names; chapter hub pages about 20 words | **SSC searches will not land here** |
| Practice | 3 own-written questions per scene | **Too thin.** Students judge readiness by board questions |
| Course funnel | Generic "Board & Beyond কোর্স" card → bandb.academy home; books card → products | **Misses the real product.** bandb.academy sells "SSC 2027 বিজ্ঞান · লাস্ট হোপ" (Physics, Chemistry, Biology, Higher Math). The lab never names it |
| Measurement | `ga_id` empty, no UTM on course links | **Blind.** We cannot tell if the lab sells a single course |
| Ads | AdSense planned on reading pages | **Drop it.** Edtech ads would send our students to competitors; one course sale is worth more than months of ad money |
| Speed | Every scene and the home page load `three.module.js` unminified (1.3 MB) | **Fix.** Cheap Android phones on mobile data are our main users |
| Review | `reviewed_by` empty on all scenes; `docs/REVIEW.md` missing | **Blocker**, but B&B already has a physics, a chemistry and a biology teacher on the course |
| Domain | CNAME added 2026-12-06 in the Hostever cPanel zone, resolves and serves the site. GitHub's dedicated HTTPS certificate for the subdomain is still provisioning | **Done** (recheck in a few hours, then turn on Enforce HTTPS in the GitHub Pages settings) |

What we already own and do not use yet:
- SSC textbook text for Physics (13 chapters), Chemistry (12) and Biology (14) in `P:\Bandb Resources\Science Suggession Book\01-textbook-ocr`.
- Verified SSC board questions (Physics 76 papers, Chemistry 66, Biology 68) with chapter and concept weights in `...\03-analysis\*-stats.json` and `phy-ranking.md`.
- Board Radar books and cheat sheets, and the course teachers.

## What a private tutor does, and how a page does it

| Tutor | Our page |
|---|---|
| Teaches the chapter in book order, topic by topic | A chapter page with every textbook topic in order. Each topic: short plain-Bangla explanation, one visual, one worked example, one "common mistake" |
| Draws on the board to show it | The right visual for the topic: a 2D interactive (most topics, light and fast), a short animation, or 3D only where 3D is the point (vectors, lenses, molecules, cell) |
| Solves the CQs that come in the board | Real board CQs for the chapter, solved step by step, with board and year. Never invented |
| Tells you what is important | "বোর্ডে যা আসে" box from our analysis, e.g. গতি: CQ in 100% of papers; the most-asked part is distance from a velocity-time graph |
| Checks your practice | MCQ practice with instant "কেন", chapter score saved on the phone |
| Keeps you on schedule | A simple chapter checklist and "আজকের ৫টি" from your weak chapters (exists, extend it) |
| Answers doubts | Phase 3: "প্রশ্ন আছে?" to B&B WhatsApp; an AI tutor only after the content is proven |

## Where the course sale happens
- Each chapter page ends with the matching course class: "এই অধ্যায়ের পুরো ক্লাস: পদার্থবিজ্ঞান · Abdur Rahman Pranto" → the science course page, first class free.
- After a practice set: score + "দুর্বল লাগছে? লাস্ট হোপ কোর্সে এই অধ্যায়ের ক্লাস আর চিটশিট".
- Never on the visual itself, never a pop-up. Two calm cards per page at most.
- Every link carries `utm_source=lab&utm_medium=<chapter|practice>&utm_campaign=ssc27`, so bandb.academy's analytics can count sales from the lab.

## Phases

### Phase 0. Make what exists launchable for SSC (days, mostly config)
- ~~Owner: add the DNS record~~ Done 2026-12-06: CNAME `lab` → `abdullahprobal.github.io` added in Hostever's cPanel Zone Editor for bandb.academy. DNS resolves and the site serves over HTTP already. GitHub has not yet issued its own HTTPS certificate for the subdomain (`https_certificate.state` is still null on the repo's Pages API) — that happens automatically, usually within a few hours of correct DNS. Once it shows as issued, turn on Enforce HTTPS in the GitHub Pages settings (Settings → Pages on the repo). Don't turn it on before then: the certificate currently served is GitHub's generic `*.github.io` one, which doesn't match `lab.bandb.academy` and will show a browser warning if HTTPS is forced early.
- Owner: create a GA4 property and put its ID in `content/site.json` `ga_id`.
- Owner: ask the three course teachers to review their subject (checklist in `docs/REVIEW.md`, to write).
- Build: `content/site.json` gets `adsense_client` left empty for good; remove ad slots from the plan.
- Build: switch the vendored three.js to the minified build; load it only on pages with a 3D visual.
- Build: home page leads with SSC: "SSC বিজ্ঞান: কঠিন অধ্যায় সহজে" with Physics / Chemistry / Biology doors in textbook chapter order. The existing HSC scenes move under "HSC (শীঘ্রই আরও)".
- Build: replace the generic course promo with the SSC science course card plus UTM tags; GA events: chapter opened, topic finished, practice score, course click.

### Phase 1. One pilot chapter, done completely: SSC Physics ২. গতি
Why this one: highest board weight in physics (score 14.0, CQ in 100% of 76 papers, 2.9 MCQ per paper), and its hardest part, graphs, is exactly what a visual teaches better than a book.
- Topics in book order from `01-textbook-ocr/1-পদার্থবিজ্ঞান/02-গতি.md`, each with explanation, visual, worked example and common mistake. Key visuals: a car on a road with a live velocity-time graph (area = distance), a free-falling ball with its graphs, scalar vs vector arrows.
- Every board CQ for the chapter from the bank, solved; MCQ practice from the bank.
- Teacher review by the physics teacher before publishing.
- **Test with 5–10 real SSC students** without the textbook: can they solve a board CQ afterwards? Record time spent and where they got stuck.
- Measure what one chapter costs to build and review. That number sets the schedule for everything after.

### Phase 2. The heaviest chapters, for SSC 2027 (now through the exam)
Order by board weight from our analysis:
- Physics: ২ গতি (pilot), ৪ কাজ, ক্ষমতা ও শক্তি, ৩ বল
- Chemistry: ৫ রাসায়নিক বন্ধন, ১১ খনিজ সম্পদ: জীবাশ্ম, ৭ রাসায়নিক বিক্রিয়া
- Biology: ২ জীবকোষ ও টিস্যু, ১১ জীবের প্রজনন, ১২ জীবের বংশগতি ও জৈব অভিব্যক্তি

Nine chapters that carry the largest share of marks. Each one is a search landing page and a reason to try the course. Promote through the B&B Facebook page, YouTube class descriptions and the Board Radar books (QR to the chapter page).

### Phase 3. The whole SSC syllabus, for SSC 2028 (Class 9 onward)
- All 39 chapters, in board-weight order inside each subject.
- Tutor habits: chapter checklist, weak-chapter "আজকের ৫টি", a "মনে রাখো" formula page per subject, "প্রশ্ন আছে?" to WhatsApp.
- Class 9 students start from chapter 1 with a year to go. This is where "replace the tutor" is won, and it feeds the SSC 2028 science batch.

### Phase 4. HSC
Yes, it is possible: the same engine already runs 19 HSC-level scenes. Start it when two things are true: the SSC model is proven by numbers (students understand, course clicks happen), and B&B has an HSC science course to sell (bandb.academy says HSC is "শীঘ্রই আসছে"). HSC is about twice the size (two papers per subject) and we have no verified HSC question bank yet, so it needs its own source of board questions first.

## How we know it works
- Search: SSC topic pages showing up in Google Search Console, clicks per week.
- Learning: in the pilot test, share of students who solve a board CQ after the page alone.
- Engagement: topics finished per visit, practice sets completed.
- Business: course clicks from the lab, and sales tagged `utm_source=lab` on bandb.academy.

## Rules (in addition to PLAN.md)
- Write in our own words from the textbook's content; never copy textbook sentences or figures.
- Board questions only from the verified bank, with board and year. Never invent a question or a statistic.
- Nothing is published until its subject teacher fills `reviewed_by`.
- A page must load and work on a cheap Android phone on mobile data. 3D only when it teaches something 2D cannot.

## Decisions for the owner (defaults in brackets)
1. Subject order inside each phase. [By board weight, as listed above]
2. Reviewers. [The course teachers: physics, chemistry, biology]
3. Ads. [None. The course is the product]
4. Doubt-asking channel. [WhatsApp in Phase 3; AI tutor later]
5. What happens to the HSC scenes. [Stay online under an HSC section; no new HSC work until Phase 4]
