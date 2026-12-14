# Skillstack

**Language shapes thinking.** Skillstack is an independent, MIT-licensed engineering skill framework derived from [pstack by Lauren Tan](https://github.com/cursor/plugins/tree/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack). It preserves upstream's engineering workflows, verification discipline and principles while exposing a predictable, domain-action vocabulary.

Start with [`workflow-run`](./skills/workflow-run/SKILL.md) for nontrivial engineering work, or [`workflow-help`](./skills/workflow-help/SKILL.md) to choose a capability. See the [skill ontology](docs/ontology.md), [migration map](docs/migration.md) and [upstream provenance](docs/upstream.md).

## Install

**Cursor:** clone this repository and symlink the checkout to the local plugin folder (where local plugins are allowed):

```sh
mkdir -p ~/.cursor/plugins/local
ln -s "$(pwd)" ~/.cursor/plugins/local/skillstack
```

Install Cursor's `cursor-team-kit` separately for its control and cleanup skills. Restart Cursor and run `/workflow-configure-models`.

**Claude Code:** once the standalone repository is published:

```text
/plugin marketplace add johnmiroki/skillstack
/plugin install skillstack@skillstack
/skillstack:workflow-configure-models
```

The generated Claude Code plugin lives at `harness/skillstack/claude-code`. After editing canonical files, run `node scripts/generate-harness-trees.mjs` and commit the generated changes. The adapters retain upstream limitations; see [upstream and dependencies](docs/upstream.md).

**Codex and other harnesses:** the canonical skill directories can be read as Agent Skills, but the full workflow has not been ported or tested on these harnesses. Do not assume equivalent subagent behavior.

## get started

two steps:

1. run [`/workflow-configure-models`](./skills/workflow-configure-models/SKILL.md), pick a reasoning budget, and choose which models you want.
2. use [`/workflow-run`](./skills/workflow-run/SKILL.md) whenever you're doing anything that requires rigor.

new here? the [skillstack guide](./docs/guide/README.md) walks you through a first real task, from setup and prompting through verification and overnight runs. stuck, or unsure which skill fits? ask [`/workflow-help`](./skills/workflow-help/SKILL.md).

that's it. the other skills are situational, and the mode skill uses them for you as needed. out of the box, code delegates (feature, refactoring, bug fix, perf, hillclimb), prose, and judgment go to opus 5.5 at xhigh, and no role runs above xhigh. outside a review panel, fable 5.2 runs only when you name it or after two opus 5.5 runs of the same brief fail. the default panel is fable 5.2 / opus 5.5 / gemini 4 neon. [`/workflow-configure-models`](./skills/workflow-configure-models/SKILL.md) changes any of it.

## usage

use [`/workflow-run`](./skills/workflow-run/SKILL.md) at the start of a task. it reads your request, picks from a set of playbooks, and runs the other skills as the steps need them.

pick `/workflow-run` from the `/` menu before you type your task, so cursor attaches the skill to the message.

### just use [`/workflow-run`](./skills/workflow-run/SKILL.md)

this skill is the main shortcut. i use it whenever i need the agent to do rigorous engineering work. it comes with twenty-two playbooks:

```
/workflow-run this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro
first, then fix and verify.
```

```
/workflow-run i'm going to bed. land the stack even if ci flakes. i want everything merged by
morning.
```

<details>
<summary>the twenty-two playbooks</summary>

| playbook | for |
|---|---|
| [investigation](./skills/workflow-run/playbooks/investigation.md) | a read-only question. how does x work, why was y built this way, are we sure. |
| [bug fix](./skills/workflow-run/playbooks/bug-fix.md) | reproduce a defect, root-cause it, and fix with runtime evidence. |
| [perf](./skills/workflow-run/playbooks/perf-issue.md) | trace a measured slowness and improve it against a baseline. |
| [hillclimb](./skills/workflow-run/playbooks/hillclimb.md) | sustained, scientific improvement of one metric against a target, looping hypotheses with before/after measurement and one commit per accepted win. |
| [runtime forensics](./skills/workflow-run/playbooks/runtime-forensics.md) | diagnose a live symptom (leak, idle-cpu spin, glitch) from instrumentation. |
| [trace forensics](./skills/workflow-run/playbooks/trace-forensics.md) | diagnose a captured profiling artifact (cpuprofile, trace, spindump, heap snapshot). |
| [feature](./skills/workflow-run/playbooks/feature.md) | new or changed behavior, built from a named data shape. |
| [refactoring](./skills/workflow-run/playbooks/refactoring.md) | a behavior-preserving change to structure or shape. |
| [prototype](./skills/workflow-run/playbooks/prototype.md) | a throwaway sketch to make a design or behavioral decision cheaply, or to settle an empirical fork by observing it. |
| [visual parity](./skills/workflow-run/playbooks/visual-parity.md) | pixel-exact ui equivalence between two implementations. |
| [authoring a skill](./skills/workflow-run/playbooks/authoring-a-skill.md) | writing or editing a SKILL.md. |
| [eval](./skills/workflow-run/playbooks/eval.md) | test how a skill or prompt change affects agent behavior, blinded. |
| [babysit](./skills/workflow-run/playbooks/babysit.md) | drive a pr or a stack to merge-ready: conflicts, review threads, ci. |
| [shipping](./skills/workflow-run/playbooks/shipping.md) | independently verify a green stack, then land the contiguous verified run bottom-up through github by default or origin when available. |
| [autonomous run](./skills/workflow-run/playbooks/autonomous-run.md) | drive a long task to completion without stopping. |
| [autopilot-full](./skills/workflow-run/playbooks/autopilot-full.md) | run independent prs to merged with one owner per pr. a swarm verifies each code-ready head, and every later change to the patch gets a fresh check. |
| [autopilot-stack](./skills/workflow-run/playbooks/autopilot-stack.md) | autopilot-full without the merge. build and verify prs for the operator to review and land, stacking a pr only on a pr it builds on. |
| [session pickup](./skills/workflow-run/playbooks/session-pickup.md) | resume or take over a prior agent's in-flight work. |
| [pause safely](./skills/workflow-run/playbooks/pause-safely.md) | suspend in-flight work cleanly so it can be resumed later. |
| [multi-phase plan](./skills/workflow-run/playbooks/multi-phase-plan.md) | work that spans phases or stacked PRs. |
| [worktree cleanup](./skills/workflow-run/playbooks/worktree-cleanup.md) | reclaim disk by pruning merged or abandoned worktrees and stale ios simulators, safety-gated. |
| [opening a pr](./skills/workflow-run/playbooks/opening-a-pr.md) | open a ready pr from small ordered commits with a conventional commits title and a briefing-style body. invoked at the end of every other playbook. |

</details>



when invoked it:

1. matches your task to a [playbook](./skills/workflow-run/playbooks/) and opens a todo list whose first items are its steps, copied in verbatim.
2. routes to the other skills as the steps fire.
3. writes unslopped replies framed for the consumer and the maintainer.

the full rules and playbooks live in [`skills/workflow-run/SKILL.md`](./skills/workflow-run/SKILL.md).

to keep [`/workflow-run`](./skills/workflow-run/SKILL.md) on across turns, pick it from the `/` menu and press option+enter (mac) or alt+enter (windows) instead of enter. that makes it a [custom mode](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode), which cursor offers in the agents window and the cli. it stays in context every turn until you exit the mode. plain enter attaches it to one message only.

[`/workflow-run`](./skills/workflow-run/SKILL.md) works extremely well with cursor's `/loop` command. you can make cursor work for many hours without sacrificing rigor.

## skills

[`/workflow-run`](./skills/workflow-run/SKILL.md) runs most of these for you when a step needs them (`investigate-rationale`, `design-architecture`, `design-compare-alternatives`, `execute-parallel`, `review-challenge-change`, `write-edit-prose`, `review-code-comments`, `write-technical-docs`, `execute-fix-test-first`, and the principles). the table below is for when you want one directly:

```
/investigate-implementation do we cancel runs? do we have an n+1 when we look up every run to cancel?
```

```
/review-challenge-change review this pr.
```

<details>
<summary>all skills</summary>

| skill | use it when |
|---|---|
| [`/workflow-run`](./skills/workflow-run/SKILL.md) | default entry point for any non-trivial task. |
| [`/workflow-help`](./skills/workflow-help/SKILL.md) | you're new to skillstack, or unsure which skill, playbook, or principle fits. finds out what you're trying to do, answers that part, and hands you a prompt to type. runs only when you type `/workflow-help`. |
| [`/task-confirm-understanding`](./skills/task-confirm-understanding/SKILL.md) | you want the agent to play back your goal and the problem before it starts. runs only when you type `/task-confirm-understanding`. |
| [`/task-refine-prompt`](./skills/task-refine-prompt/SKILL.md) | you want a prompt made deeper, not bigger, before you send it: what a top professional would do that you didn't ask for, the raw material they'd start from, their methods and tools, and an outside check that the result is right. hands back the rewritten prompt, which asks the agent to prototype any choice an experiment can settle and leaves product and preference choices to you. doesn't do the task. runs only when you type `/task-refine-prompt`. |
| [`/task-reframe-concept`](./skills/task-reframe-concept/SKILL.md) | you can't name what you're building, so you can't ask an agent for it clearly. starts from your files and your own words. if they could describe more than one problem, it lists the two or three it could be, with the sign that tells each apart, and picks the likeliest. then it gives 8 to 12 expert terms ranked by how much they'd change what you build, each tied to the part of your description it names and to a real project whose link it checked. borrows terms from 2 or 3 neighboring fields that solved the same problem under other names, says where each analogy breaks, then rewrites your description with the new words. runs only when you type `/task-reframe-concept`. |
| [`/investigate-implementation`](./skills/investigate-implementation/SKILL.md) | you want a walkthrough of how a subsystem works. |
| [`/investigate-rationale`](./skills/investigate-rationale/SKILL.md) | you want to know why something was built this way. answers from the record, not the code: the commits and pr discussions that introduced it and each later change, and other sources when that trail is thin. cites what the authors wrote, marks its own inferences, and says what the record does not answer. |
| [`/context-recall-history`](./skills/context-recall-history/SKILL.md) | you're starting or resuming work and want your recent context on a topic rebuilt from your own chat history and the shared record, handed back as a tight current-state brief. |
| [`/context-catch-up`](./skills/context-catch-up/SKILL.md) | you want what changed in this chat since your last message, in plain words and small visuals, with every item waiting on you listed and decidable from the reply alone, even when that makes the reply long. |
| [`/context-catch-up-video`](./skills/context-catch-up-video/SKILL.md) | you want the `/context-catch-up` catch-up as a short subtitled video of slides, with the calls waiting on you as text under it. |
| [`/investigate-change-impact`](./skills/investigate-change-impact/SKILL.md) | you have a small-looking change and want to know what else it could break, with the one fact it's safe because of proven by running code, not asserted. |
| [`/design-architecture`](./skills/design-architecture/SKILL.md) | you're about to write code that crosses a function boundary and want the caller's usage, types, and module shape settled first. |
| [`/design-compare-alternatives`](./skills/design-compare-alternatives/SKILL.md) | you want N parallel attempts at the same thing, then to grab the best parts of each. |
| [`/execute-parallel`](./skills/execute-parallel/SKILL.md) | you want N parallel workers across different slices or races, then one aggregated report. |
| [`/review-challenge-change`](./skills/review-challenge-change/SKILL.md) | you have a diff and want different models to try to break it, keeping only findings a run proves. |
| [`/workflow-personalize`](./skills/workflow-personalize/SKILL.md) | you want your own `-mode` skill, drafted from how you've actually worked. |
| [`/execute-build-bot-ui`](./skills/execute-build-bot-ui/SKILL.md) | you want a page or dashboard whose buttons wake a Grok Bot over a webhook, including the sender-key handoff and Tailscale. |
| [`/workflow-configure-models`](./skills/workflow-configure-models/SKILL.md) | you want to pick which models skillstack uses per role. detects your models and writes a config rule. |
| [`/skill-learn-from-session`](./skills/skill-learn-from-session/SKILL.md) | a long task landed and you want the recipe captured as a skill edit. |
| [`/skill-prevent-repeat-errors`](./skills/skill-prevent-repeat-errors/SKILL.md) | you keep correcting agents for the same mistakes. mines history for mistake classes, fixes each at the highest level that works (architecture, then types, lint, and ci, then tests, with docs last), and keeps a table pairing each rule with what enforces it. |
| [`/skill-optimize-instructions`](./skills/skill-optimize-instructions/SKILL.md) | you want to cut agent-facing markdown bloat. inventories docs, rules, and skills, replaces enforceable claims with code, types, lints, or tests, deletes dead prose, and drops surviving text that fails blinded ablation. |
| [`/explain-system`](./skills/explain-system/SKILL.md) | you want to actually understand a change or subsystem, not just have it summarized. runs investigate-implementation + investigate-rationale and weaves one plain explanation, built up diagram by diagram. |
| [`/execute-fix-test-first`](./skills/execute-fix-test-first/SKILL.md) | you're fixing a bug and there's a cheap local test path. write the failing test first, then the fix. |
| [`/verify-benchmark`](./skills/verify-benchmark/SKILL.md) | you ran a benchmark or measured a speedup or regression. vets the number (limiter, tuning, errors, repeat runs, end-to-end relevance) before you report or act on it. |
| [`/review-code-comments`](./skills/review-code-comments/SKILL.md) | strip comments before review; spawns Comment Reviewer, fixes accepted findings, offers encodings for claimed constraints. |
| [`/execute-typescript-standards`](./skills/execute-typescript-standards/SKILL.md) | you're reading or editing typescript. grounds the type-system-discipline principle in syntax. |
| [`/workflow-design-run`](./skills/workflow-design-run/SKILL.md) | no bundled playbook fits. designs a rigorous, auditable playbook for the task. |
| [`/context-log-decisions`](./skills/context-log-decisions/SKILL.md) | you want a reviewable decision trail. logs decisions to a tsv you can commit. |
| [`/verify-create-harness`](./skills/verify-create-harness/SKILL.md) | your project has no scripted way to prove app behavior. generates a project-local verify skill with a feature map, for any language or platform. |
| [`/verify-maintain-harness`](./skills/verify-maintain-harness/SKILL.md) | your verify skill's feature map has drifted from the app. source wave + one live pass, at most one PR of proven corrections. |
| [`/verify-create-formal-model`](./skills/verify-create-formal-model/SKILL.md) | tests can't reach the case that breaks a race, retry, state machine, parser, or unsafe code. verifies one property with the tool that fits and generates a project-local skill to recheck it on every change. |
| [`/verify-maintain-formal-model`](./skills/verify-maintain-formal-model/SKILL.md) | code your formal verification covers has changed since it was last checked. updates the model, harness, or properties to match the code, reruns, and says whether each failure is drift in the verification or a bug in the code. |
| [`/explain-formal-model`](./skills/explain-formal-model/SKILL.md) | someone who owns the behavior or proof needs to see it, not read a spec. checks a tla+ model or a lean 4 proof, draws it as mermaid, marks each rule break or unproven gap, and gives the shortest path to each one. |
| [`/write-edit-prose`](./skills/write-edit-prose/SKILL.md) | you're cleaning up writing. removes AI tells. |
| [`/explain-simply`](./skills/explain-simply/SKILL.md) | you want the last message restated in plain human language, no jargon. |
| [`/write-technical-docs`](./skills/write-technical-docs/SKILL.md) | layered doc standard (Diátaxis + Google developer style + STE + Global English) for docs, RFCs, readmes, PR descriptions, commit messages. |

</details>



### examples

mostly i type [`/workflow-run`](./skills/workflow-run/SKILL.md) at the start of a task and let it route to a playbook. the other skills fire as the steps need them. a few i reach for directly.


<details>
<summary>all the examples</summary>

```
bug fix:           /workflow-run this pr has a subtle bug where the scroll drifts every 750ms even
                   when idle. repro first, then fix and verify.
perf:              /workflow-run a big list takes a second or two to load even though we virtualize.
                   run a cpu trace and tell me why.
feature:           /workflow-run build a small feature behind a feature flag. verify it really works.
prototype:         /workflow-run build two prototypes of the markdown renderer so we can compare.
                   spawn an agent for each.
multi-phase:       /workflow-run open source these skills as a plugin. nothing internal leaks, work
                   in a temp dir, show me the dependency graph first.
overnight run:     /workflow-run i'm going to bed. land the stack even if ci flakes. i want
                   everything merged by morning.
babysit:           /workflow-run check on pr 123. anything outstanding?
visual parity:     /workflow-run the row spacing is too tall when this flag is on. the second image
                   is correct. repro and fix until it matches.
figure it out:     /workflow-run i'm stepping away. migrate every caller from the synchronous store
                   to the new async one, keeping behavior identical. i want to trust it was done
                   right when i'm back.
investigate-implementation:               /investigate-implementation do we cancel runs? do we have an n+1 when we look up every run to cancel?
investigate-rationale:               /investigate-rationale is this feature flag not on yet?
design-architecture:         design this instrumentation to be high signal with no false positives. /design-architecture
                   this first.
design-compare-alternatives:             /design-compare-alternatives take my prompt to the arena verbatim. i want to compare their proposals
                   with yours.
execute-parallel:             /execute-parallel check every package under packages/ against its check.sh. one worker per
                   package. one report.
review-challenge-change:       /review-challenge-change review this pr.
execute-fix-test-first:               /execute-fix-test-first implement
write-edit-prose:            can we unslop and tighten the new changes?
skill-learn-from-session:           /skill-learn-from-session that took too long. capture what we learned so the next run doesn't
                   repeat it.
skill-prevent-repeat-errors:           /skill-prevent-repeat-errors
skill-optimize-instructions:          /skill-optimize-instructions
context-log-decisions: /context-log-decisions keep a decision trail i can review when i'm back.
workflow-personalize:       /workflow-personalize
help:              /workflow-help which skill should i use to review this branch?
```

</details>

## the `engineering-worker` and Comment Reviewer subagents

[`/workflow-run`](./skills/workflow-run/SKILL.md) runs in the chat that receives it. that chat owns the playbook, the todo list, and every subagent spawn.

skillstack also ships [`subagent_type: "engineering-worker"`](./agents/engineering-worker.md) as the wrapper for delegates spawned during a run. it reads `workflow-run` in full, including its inline principles index, before doing any work. substituting `generalPurpose` skips that read and drifts. do not spawn `engineering-worker` to run the playbook itself.

[`/workflow-run`](./skills/workflow-run/SKILL.md) and [`subagent_type: "engineering-worker"`](./agents/engineering-worker.md) route through the same wrapper.

skillstack also ships [Comment Reviewer](./agents/comment-reviewer.md), a read-only comment reviewer available as `subagent_type: "comment-reviewer"`. usually invoke it through [`/review-code-comments`](./skills/review-code-comments/SKILL.md), not directly.

## principles

twenty-four short skills, one principle each. `workflow-run` indexes them inline and reads that index at task start. the standalone files are there so other skills can reference a principle by name, and so the index can point at the full rule for each.

<details>
<summary>all twenty-four principles</summary>

| principle | group | rule |
|---|---|---|
| [laziness-protocol](./skills/principle-laziness-protocol/SKILL.md) | core | Bias toward deletion and the smallest change that solves the problem. |
| [foundational-thinking](./skills/principle-foundational-thinking/SKILL.md) | core | Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious. |
| [redesign-from-first-principles](./skills/principle-redesign-from-first-principles/SKILL.md) | core | Redesign as if the requirement had been a foundational assumption from day one, instead of bolting it on. |
| [attack-the-premise](./skills/principle-attack-the-premise/SKILL.md) | core | Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it. |
| [subtract-before-you-add](./skills/principle-subtract-before-you-add/SKILL.md) | core | Remove dead weight, redundant validators, and stub references first, then build on the simpler base. |
| [minimize-reader-load](./skills/principle-minimize-reader-load/SKILL.md) | core | Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope. |
| [outcome-oriented-execution](./skills/principle-outcome-oriented-execution/SKILL.md) | core | Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code. |
| [experience-first](./skills/principle-experience-first/SKILL.md) | core | Choose user delight over implementation convenience; ship fewer polished features over more rough ones. |
| [exhaust-the-design-space](./skills/principle-exhaust-the-design-space/SKILL.md) | core | Build 2-3 competing prototypes and compare side by side before committing. |
| [build-the-lever](./skills/principle-build-the-lever/SKILL.md) | core | Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun. |
| [model-the-domain](./skills/principle-model-the-domain/SKILL.md) | architecture | Encode the domain in a structure instead of scattered conditionals. |
| [boundary-discipline](./skills/principle-boundary-discipline/SKILL.md) | architecture | Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions. |
| [type-system-discipline](./skills/principle-type-system-discipline/SKILL.md) | architecture | Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas. |
| [make-operations-idempotent](./skills/principle-make-operations-idempotent/SKILL.md) | architecture | Converge to the same end state regardless of partial prior runs. |
| [migrate-callers-then-delete-legacy-apis](./skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | architecture | Migrate callers and delete the old API in the same wave instead of preserving compatibility layers. |
| [separate-before-serializing-shared-state](./skills/principle-separate-before-serializing-shared-state/SKILL.md) | architecture | Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant. |
| [prove-it-works](./skills/principle-prove-it-works/SKILL.md) | verification | Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'. |
| [fix-root-causes](./skills/principle-fix-root-causes/SKILL.md) | verification | Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate. |
| [sequence-verifiable-units](./skills/principle-sequence-verifiable-units/SKILL.md) | verification | Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer. |
| [test-behavior-not-implementation](./skills/principle-test-behavior-not-implementation/SKILL.md) | verification | Apply when you write, change, or keep a test. Assert what the code's users can observe, so the test fails when that behavior breaks and keeps passing when only the internals change. |
| [explain-the-number](./skills/principle-explain-the-number/SKILL.md) | verification | Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think. |
| [guard-the-context-window](./skills/principle-guard-the-context-window/SKILL.md) | delegation | Route bulk to subagents; keep summaries in the main thread, not raw payloads. |
| [never-block-on-the-human](./skills/principle-never-block-on-the-human/SKILL.md) | delegation | Proceed, present the result, let the human course-correct after the fact; reserve confirmation for irreversible actions. |
| [encode-lessons-in-structure](./skills/principle-encode-lessons-in-structure/SKILL.md) | meta | Encode the rule as a lint, metadata flag, runtime check, or script instead of more text. |

</details>

## not shipped here

a few things `workflow-run` references but doesn't bundle:

- `/deslop` and the `deslop` skill ship in the `cursor-team-kit` plugin.
- `control-cli` (for CLIs and TUIs) and `control-ui` (for browser, Electron, web) ship in `cursor-team-kit` too.
- `/create-skill` is a cursor built-in. cursor also ships a built-in `/autopilot` that watches a pr. inside `workflow-run`, pr-status requests go to the [babysit playbook](./skills/workflow-run/playbooks/babysit.md) instead.

install `cursor-team-kit` alongside skillstack if you want the full set.

## why are there no planning skills?

cursor already has a great plan mode which works great with skillstack. but personally, i don't believe in planning. the best spec is code. if you do want to make a plan, [`/workflow-run`](./skills/workflow-run/SKILL.md) covers it, but it's not a default. 

## make it yours

`workflow-run` is my style. you may not want exactly that.

type [`/workflow-personalize`](./skills/workflow-personalize/SKILL.md). it mines your recent transcripts, drafts a `<your-name>-mode` skill from how you've actually worked, and routes through skillstack underneath. you keep skillstack as the base and end up with your own routing skill alongside `workflow-run`.

models are configurable too. type [`/workflow-configure-models`](./skills/workflow-configure-models/SKILL.md). it detects the models you have access to and writes a small always-applied rule mapping each role (code, judgment, the review panels) to a model. every skill reads it and falls back to sensible defaults when the rule is absent, so you override only what you want.

when a default changes, a rule written before the change still pins the old default until you run `/workflow-configure-models` again. that run replaces the old defaults it recognizes and keeps any other role whose model differs from the default. to drop a pin it does not recognize, delete that role's line or the file first.

## automations

skillstack also ships a dormant [benny automation pack](https://github.com/johnmiroki/skillstack/tree/main/automations/benny). benny triages slack issue reports, then reproduces and fixes confirmed bugs with real ui evidence. its files are not registered as slash skills.

to set it up, point cursor at [`FOR_AGENTS.md`](https://github.com/johnmiroki/skillstack/blob/main/automations/benny/FOR_AGENTS.md). setup copies the pack into the target repository at `.cursor/automations/benny/`, enables skillstack there for shared skills, and keeps user configuration outside the copied pack. benny runs on cursor automations, so it is cursor-only.

## license

MIT
