# Prompts worth copying

Swap in the real paths, skills, and done checks. Informal wording works.

## Understand

- `/workflow-run read <thread>. restate the underlying issue in your own words, in plain english.`
- `/task-confirm-understanding <long or messy ask>`
- `/task-refine-prompt <the prompt you're about to send>`
- `/task-reframe-concept <what you're building, in your own words>`
- `/workflow-run investigate why <symptom>. give me what we know, what data you used, and your best hypotheses. don't change any code yet.`
- `use /investigate-implementation to understand <subsystem>. then use /investigate-rationale to find out why it broke recently.`
- `/context-recall-history my work on <topic> from last week, then read <issue>.`
- `/explain-system me why you implemented it this way and not <other way>. what did you trade off?`
- `/workflow-run take over this branch. read the decision log, find what's done, and continue. don't redo finished work.`

## Build

- Bug: `/workflow-run <symptom>. repro first, then fix and verify.`
- Bug in an app: `/workflow-run repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.`
- Bug with a cheap test: `/workflow-run repro <bug> first. if there's a cheap test path, /execute-fix-test-first it. then fix and rerun.`
- Feature: `/workflow-run add <behavior>. <current output> stays byte-identical. verify both.`
- Refactor: `/workflow-run move <code> into one module, zero behavior change. record the current output first and prove it's unchanged after.`
- Perf: `/workflow-run <operation> takes <time> on <fixture>. trace it, fix the measured cause, show me before and after.`

## Design and plan

- `/workflow-run prototype a few options for <feature>. take screenshots or videos for me to compare.`
- `/workflow-run we need <feature>. /design-architecture it first, and answer open questions with prototypes. let me review before proceeding.`
- `/workflow-run write a tutorial for how i would use <new package> first. then /explain-system me why it beats the current one.`
- `ask /design-compare-alternatives for a second opinion on this thread and our approach.`
- `/workflow-run turn this design into a plan. small verifiable PRs, each with its own verification steps.`
- `/workflow-run plan the migration of <library> to <target>. small verifiable PRs. the result must match the original exactly, bugs included.`

## Review and ship

- `/review-challenge-change the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's a real bug or regression.` Read the Dropped list too.
- `/skill-optimize-instructions <dir or repo>` audits agent-facing markdown, encodes enforceable rules in code and lints, and prunes the rest by blinded ablation.
- `/verify-create-formal-model prove <property> holds in <module>, even when <steps> interleave or retry.` After merges or refactors in that code: `/verify-maintain-formal-model`.
- `/execute-parallel check every package under <dir> against its check script. one worker per package. one report.`
- `/workflow-run open the pr. small ordered commits, evidence in the description.`
- `/workflow-run babysit this pr. get it green.` For status only: `/workflow-run check on pr <number>. anything outstanding?`
- `/workflow-run land the stack.`

## Away and back

- `/workflow-run im going to bed. <goal> in a fresh worktree off <base>. done means <checks>. keep a decision log. don't ask me before committing. /loop until done. if you're truly stuck after a few hours, stop and write up why.`
- `/context-log-decisions catch me up on what you did last night.` Read its Attention section first.
- `/context-catch-up` catches you up on this chat since your last message and lists every call that waits on you.
- `/workflow-run full autopilot on this queue. each item is independent.`
- `/workflow-run autopilot these changes, but don't merge. i'll land them.`
- `/skill-learn-from-session capture what we learned so the next run doesn't repeat it.` Approve only edits that change a future decision.
- `/explain-simply` restates the last reply in plain words.
