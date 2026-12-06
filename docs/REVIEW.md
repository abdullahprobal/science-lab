# Scene review checklist

For the subject teacher reviewing a scene before `reviewed_by` is filled in. Takes about
10–15 minutes per scene. `node tools/build.mjs --release` refuses to publish any scene
whose `reviewed_by` is still empty, so nothing goes live before this is done.

## How to review one scene

1. Open the scene: `python -m http.server 8766 --directory site`, then
   `http://localhost:8766/scene.html?s=<id>` and `http://localhost:8766/read/<id>.html`.
2. Read `content/scenes/<id>.json` side by side with the scene on screen.
3. Go through every item below. Note anything wrong directly in the JSON file (or tell
   the implementer the line and the fix) — do not just say "looks fine."
4. When everything checks out, edit `content/scenes/<id>.json` yourself and set
   `"reviewed_by": "<your name>"`. Leave it empty if anything in the checklist fails.

## Checklist

**Physics/maths**
- [ ] `idea`, `formula`, `example` text is correct, and matches what the 3D scene actually
      shows (check two or three slider positions, not just the first one).
- [ ] Every number in `example`/`example2` is right when you redo the calculation yourself.
- [ ] `check()` in `site/js/scenes/<id>.js` already passed `node tools/check.mjs` — re-verify
      the textbook values it uses are the right ones for this topic, not just internally consistent.
- [ ] Units and sig figs are consistent with how the NCTB book / board exam writes them.

**Bangla text**
- [ ] Written in our own words, not copied from the textbook (checklist item from `docs/PLAN.md`).
- [ ] No invented board question, exam fact or statistic anywhere in `reading` or `questions`.
- [ ] Plain, short sentences; English term in brackets on first use; g = 9.8 m/s² unless the
      preset says otherwise.

**Quiz**
- [ ] Every question in `questions` has exactly one correct `answer` index.
- [ ] Every `why` is true and is not just a restatement of the question.
- [ ] No question is trivially guessable from the wording.

**Tour**
- [ ] Each `tour` step's `caption_bn` matches what the `values`/`camera` actually show at
      that step (run the tour, don't just read the JSON).

**Tags**
- [ ] `ssc` is `true` only if this exact idea, at this depth, is actually asked in the SSC
      syllabus — not merely "related." Check against
      `P:\Bandb Resources\Science Suggession Book\01-textbook-ocr`. Wrong tags send the wrong
      students to a page that is too hard (or too easy) for them.
- [ ] `related` scene ids are genuinely the same topic area, not just the same subject.

## Record of reviewers

Keep this list current for the home page's "কারা পড়ে দেখেছেন" line (if ever added) and for
whoever asks who reviewed what.

| Subject | Reviewer |
|---|---|
| Physics | — |
| Chemistry | — |
| Biology | — |

Suggested reviewers (from `docs/PLAN.md` and the bandb.academy course page): the physics,
chemistry and biology teachers of the SSC science course (Abdur Rahman Pranto, Tamim
Mourshed, Sidratul Saif) are the natural first reviewers, since they already teach this
exact syllabus.
