# One claim, everything pointed at it

Design for the positioning pass on the CV site. Branch `feat/solution-first`.

## Intent and the why

Frank is losing searches at round two, consistently. First screens pass, though he cannot measure how many never start.

The failure is legibility, not missing evidence. Two readings of the same problem:

- Higher roles (Engineering Manager, Forward Deployed Engineer, Solutions Architect) read as "he doesn't have the skills, and I don't see the value he'll bring otherwise."
- Senior Engineer roles read as "this is a bit messy, so I'm not sure what he can and can't do."

Neither reader can resolve the site to a sentence about what Frank is. One fills the blank with the gap he fails on. The other fills it with noise.

The site asks them to do that work. The home page offers six problem cards, seven capability sliders, an interactive career chart, five role pages, six signal cards and seven destination cards, all presented as equally weighted forks. Every fork asks the reader to pick an identity for him.

Frank's framing: inch wide, mile deep. Not mile wide, inch deep. The depth here is the asset. The entrance is the problem.

## The claim

Approved by Frank, 2026-12-04:

> The same person at every stage. He wins the work, scopes it, designs it, builds it, runs it, and is still the one called years later. Nobody hands off.

It is provable from data already in the repo:

- 160+ projects sold and delivered with no delivery team behind him (`scenarios.ts`, `presales`: "there was no handover to a delivery team: what I promised in the room is what I then had to make exist").
- Four years as National Auto Service's only technical voice, still accountable (`workHistory.json`, `nas`; `scenarios.ts`, `ops`).
- Four systems still running and still his (`lib/systems.ts`, `ownership: "mine"`).

It answers both failure modes. The high roles are told what the value is. The senior roles are told exactly what he can and cannot do.

## Goals

- A reader can say what Frank is after the first screenful, without choosing.
- Every section below reads as evidence for that one claim.
- Each role page is the same claim aimed at a role, not a different claim per role.
- The depth stays. Nothing is deleted to buy clarity.

## Non-goals

- Cutting content, pages or sections. Volume is not the problem.
- Restructuring the blueprint system. Sections stay modules.
- New evidence, outcomes, metrics or scale. Every claim traces to repo data.
- Changing the honesty posture. Limits stay stated plainly.

## Anti-goals

What would make this a failure even if it ships cleanly:

- The site reads as a positioning exercise. Consultant vocabulary, "solutions" as an abstract noun, claims that outrun the evidence.
- Stack material is removed to make room for prose. Frank cannot measure top-of-funnel loss, so trading invisible cost for visible gain is a bad bet. Solution framing gets added, never paid for with keywords.
- Self-ratings get inflated to fit the new story. The capability check's credibility rests on enterprise scale sitting at 38.
- Work shipped weeks ago gets devalued in passing (the skills page).

## Constraints

- Writing style: no em-dashes, no "not X but Y", no rule-of-three used for effect, minimal bold, no AI vocabulary (delve, leverage, robust, seamless, showcase, elevate, harness). Short declarative sentences.
- Every claim traces to something already in `src/data`. "Primary developer on" and "led" are different claims.
- One-pagers must stay at one printed page. The box is 186x277mm. Count PDF pages, not screen height.
- `main` deploys to Netlify. Frank decides when to commit, merge and push.
- Section order is key order in the blueprint object (`lib/blueprints/builder.ts:57`).

## Approaches

Three were considered. Frank picked the second.

1. **Narrow the entrance only.** Rewrite the hero, the first section and the five role page openings. Leave the body untouched. Cheapest and lowest risk, but the forks restart three sections in and the reader still ends up choosing an identity.

2. **One claim, everything re-pointed at it. (Picked.)** Keep every page and section. State the claim once in prose, directly after the hero. Then re-point each section's heading and description so it reads as evidence for that claim rather than a parallel offer. Mostly copy and sequencing. Nothing deleted.

3. **Restructure around one spine.** Sections become stages of a single argument, merging some and demoting the capability radar and role dossiers out of the main flow. Structural work in the blueprint system, and too much change to make before the claim has survived a real conversation.

Two was picked because it acts on clarity rather than volume, and leaves the depth intact.

## What gets built

### 1. The claim section on the home page

New section, directly after the hero and before `yourProblem`. Prose, around forty words. Not a picker, not a chart, nothing to choose.

Draft copy, Frank's to approve:

> I win the work, scope it, design it, build it and run it. There was never a delivery team behind me to hand it to. Four years on, National Auto Service still calls me when it breaks.

New `BlueprintComponent` in `_sectionRegistry.ts` plus a small component under `components/blueprints/shared/`. It carries no eyebrow menu entry fork; it is the answer, not an option.

### 2. Re-point the home sections

Headings and descriptions only. No cards, rows or data change.

| Section | Today | Becomes |
|---|---|---|
| `yourProblem` | "Pick the one closest to your week" (a fork) | The same act, six times. The six cards stay; the framing stops asking the reader to choose an identity. |
| `stillRunning` | "The systems still running without me" | Already evidence for the second half of the claim. Keep, minor copy pass. |
| `capability` | "Set what your role needs, and I'll show you where I sit" (seven sliders = seven identities) | The limits half of the claim. It stops asking the reader to define him and starts answering "what can't he do". |
| `trackRecord` | "years described by the shape of the work" | The same act across every role. |
| `roleDossiers` | "Hiring for a specific role?" (five identities) | The same claim aimed at your role. |
| `beforeWeTalk` | constraints up front | Already right. Keep. |
| `fullRecord` | "Beyond the horizon" (changed this session) | The depth under the claim. Title is Frank's call; see decisions taken. |

### 3. Role pages

Each role page opens with the claim aimed at that role. The per-role `pitch.lead` and `definition.summary` in `src/data/roles/*.ts` currently each argue a different thing about Frank. They become one thing, pointed five ways.

`Pitch.astro` needs no change. The copy lives in the role definitions.

### 4. Skills and work pages

- `/work` already re-pointed this session (case studies render above highlights). Keep.
- `/skills` intro reads as depth under the claim rather than an inventory. The "Tools, not evidence" line added this session is reconsidered; see decisions taken.

### 5. Reversals of this session's work

Three changes made earlier on this branch cut against the anti-goals and come out:

- `capabilities.ts`: the `frame` axis ships with `sits: 92`, a number invented to fit the new direction. Either Frank sets it or the axis goes.
- `roles/[slug]/one-pager.astro`: the featured skills block was hidden to make room for prose. Restore it. Print room comes from elsewhere.
- `_sectionRegistry.ts`: "Tools, not evidence" on the skills page.

Kept from this session, because they recover work already in the repo and serve the claim:

- Home section order, with the engagements first.
- `stillRunning` turned on. Four rows that had never rendered.
- `caseStudy` rendering on `/work` and `/projects/[id]`.
- Case studies leading the role pages, ahead of the mapping.
- "Solution" relabelled "The call".
- The two new `caseStudy` blocks (Frankenverse, Create MVP).

## What is left to the builder

- Exact wording of each re-pointed heading and description, within the style constraints and traceable to repo data.
- Whether the claim section gets its own `id` and sidebar entry, or renders as part of the hero block.
- Print-fit rebalancing on the six one-pagers once the role sheet skills block is restored. Measure with headless Chrome, not screen height.
- Verification: `npm run check` and `npm run build` clean, all six one-pagers at one printed page, and a visual pass before Frank reviews.

## Where there is no evidence

- `sales-game.md` and `keystone.md` record what was built, never what the customer's problem was. No `caseStudy` block for either until Frank supplies one line each.
- Nothing in the repo records a decision Frank got wrong and reversed. If "owning the call" is to read as real rather than flattering, that is the missing item type, and no copy change substitutes for it.


## Decisions taken

Frank said "build it" with four questions outstanding. These are my calls, not his approval. Each is cheap to reverse.

1. **The claim is not restated in a new section.** The hero already said it almost verbatim, and so did the one-pager lead. A third statement two screens apart is the "reads as a positioning exercise" failure. Instead the hero was sharpened to carry the claim once, and its three facts were changed from credentials to proof of it (160+ delivered with no team behind him, years still accountable at NAS, work rights kept because it is a real screening fact). The planned claim section was dropped.

2. **The `frame` capability axis is gone.** Frank did not set a number, and an unearned self-rating on the widget whose credibility rests on enterprise scale sitting at 38 costs more than it buys. `code` is restored to Solutions Architect and `arch` to Forward Deployed Engineer. Re-adding the axis is a six-line change if Frank wants to set `sits` himself.

3. **"Tools, not evidence" is out** and the skills page keeps its own framing. `fullRecord` keeps "Beyond the horizon", because it is doing real work as the marker for the depth and the phrase is Frank's own.

4. **How the claim aims at Engineering Manager.** The risk was real: "nobody hands off" reads as a liability to someone hiring a person to hand work to. It bends on what owning the arc lets him see rather than what he keeps. "I have owned the whole arc myself, so I know what I am asking for when I hand a piece of it to someone else." That is one claim aimed at EM, not a second claim. Traceable to the temporary dev team he brought in and managed at NAS, and the reviews, training and hiring screen at iGoMoon.

The five aims of the one claim, as shipped:

| Role | The aim |
|---|---|
| Senior Engineer | I maintained what I shipped for years, so I know what the shortcut costs. |
| Forward Deployed Engineer | I have been the whole team in front of a customer. |
| Solutions Architect | I only ever promised what I then had to build. |
| Engineering Manager | I have been on the receiving end of every handoff I will ever make. |
| AI Enablement Lead | I run what I build, unattended, in production. |

## Print fit, as resolved

Restoring the role sheets' featured skills cost a page on Solutions Architect and AI Enablement Lead. Room came from `transferable` and `projects`, which the role page carries and which are not keyword material. The general sheet keeps skills and renders capabilities as text in two columns instead of the radar. All six measured at one printed page with headless Chrome.

## Still open

- `sales-game.md` and `keystone.md` still have no recorded problem. One line each from Frank.
- No recorded decision Frank got wrong and reversed. Not commissioned here; recorded as the gap.
- Twenty-one role pillars and thirty-four mappings were left as evidence rather than rewritten. They argue for the claim rather than against it, so homogenising them would have cost specificity. Worth a second pass if the leads land.

## Entrance coverage, as shipped

Every surface a reader can land on, and what happened to it.

| Surface | Done |
|---|---|
| Home hero | Rewritten. Carries the claim once; the three facts became proof of it. |
| Home sections | `yourProblem`, `capability`, `trackRecord`, `roleDossiers` re-pointed. `stillRunning` and `beforeWeTalk` already on-claim. |
| Five role pages | `entry.description`, `definition.summary` and `pitch.lead` rewritten as one claim with five aims. `whyNow` openings rewritten on the four that have one, because they were stating a competing identity directly under the new lead. Senior Engineer gained the `whatTranslates` block it never had. |
| Five role one-pagers | Inherit `pitch.lead`, so they carry the claim. Verified, not assumed. |
| General one-pager | Lead rewritten to the claim. |
| Search results and social cards | `site-config.json` `metadata.description` and the home blueprint description rewritten. These are entrances and were still arguing the old claim. |
| `/experience` | Description now echoes the thread: the titles change and the job underneath them does not. |
| `/work` | Already re-pointed. Case studies render above highlights. |

Deliberately untouched: about twenty-one role pillars and thirty-four mappings, the `whatTranslates` bullets on four roles, and the `/ai`, `/about`, `/credentials` and `/skills` page descriptions. The pillars and mappings are evidence for the claim rather than competing claims, and homogenising them would cost the specificity that makes them worth reading. The remaining page descriptions describe page contents and argue nothing. `display.tagline` was left because it matches the hero heading.

## Cuts, approved 2026-12-04

Frank's instruction: move the two sections off the home page, keep every line of their functionality in the repo.

- **Capability check** moved to `/about`, between the cold-starts section and the personality tests. It is an outside read on how he works, which is what that page is for. It was the purest fork on the site and it defaulted to showing enterprise scale at 38 against a need of 85, a visible red gap in the first few screens of a site whose problem is that readers see the gap and not the value. `IndexBay` computes `showFit` from whether the page links to `#capability`, so the sidebar fit dial followed it without a change. Verified on `/about`.
- **Career chart** moved to `/experience`, above the timeline it summarises. It argued tenure, which is the credential thinking the claim is trying to get away from, and `/experience` already carried the same span in full. `TrackRecord`'s link became a same-page anchor and the `history` description no longer points at a chart on the front page.
- **Hero eyebrow** cut from four focuses to two. Four identities on the first line directly above a claim that says he is one thing. The one-pagers still carry all four, so the keyword path is intact.
- **The two Lovable tools unfeatured** on `/work`. Three-hour demos at the same visual weight as a four-year engagement flatten both, and they are the clearest evidence against "I run what I build". Still listed, now below the featured work. `this-cv` was already unfeatured.
- **HubSpot FieldsJS removed from Still Running** by marking it `ownership: handed-over` rather than deleting the block. It was co-built in the iGoMoon org and adopted upstream by HubSpot, so it is not his to run. Same treatment as the SAVR work. The section now shows three rows: National Auto Service, Frankenverse, published AI tooling.

The home page is now five sections: the six engagements, what is still running, the role pages, the constraints, and the depth.
