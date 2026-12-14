---
name: workflow-help
description: Guides users through skillstack setup, /workflow-run, and picking the skill, playbook, or principle for a task. Type /workflow-help with a question.
disable-model-invocation: true
---

# Workflow Help

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in skillstack skills to Claude Code.

Answer the user's question about skillstack, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a skillstack run spends real tokens, so let them send the prompt.

A message that asks for work, such as "use skillstack to fix this bug", is not a help question. Read [`workflow-run`](../workflow-run/SKILL.md), do the work under it, and mention once that a Custom Mode keeps it on.

This file maps questions to the skills and guide pages that hold the answers. Those files own the details. Read the file you route to before you quote it, and trust it when it disagrees with this map. The links here point into the installed plugin, which the user may not be able to open, so give the user the file's public copy: `https://github.com/johnmiroki/skillstack/blob/main/` followed by its path.

## Find out what they need

Infer the need from the message and the conversation. A named situation, such as "which skill reviews a PR?", goes straight to its section. If the need is still unclear, ask one multiple-choice question with these options, then answer only the section they pick:

- Get set up
- Start a task with `/workflow-run`
- Pick a skill for a situation
- Fix a run that went wrong
- Make skillstack my own

Check the state that changes the answer, and mention it only when it does:

- No `~/.cursor/rules/skillstack-models.mdc` means `/workflow-configure-models` hasn't run for this user, so every role uses its default model.
- No `verify-*` skill or other app harness in the project means agents have no scripted way to drive the app. Mention `/verify-create-harness` when the question is about proving a change works.
- No formal verification skill in the project means no property is checked past what tests reach. Mention `/verify-create-formal-model` when the question is about a race, an invariant, or another case tests rarely hit. When one exists and the code it covers changed after the commit it records as last in sync, mention `/verify-maintain-formal-model` if the question touches that code.

When the model rule is missing and it matters, ask whether the user wants to pick a model for each role and a reasoning budget now. It matters when the user is new, the question is about setup or cost, or the answer depends on which models run. Ask at most once per chat. If the need is also unclear, ask both questions together. Offer two choices:

- Now: give them `/workflow-configure-models` to type, and answer their question too.
- Later: answer their question, and add one line saying every role keeps its default model until they run `/workflow-configure-models`.

## Get set up

1. Install with `/add-plugin https://github.com/johnmiroki/skillstack` in chat, or from Customize in the sidebar.
2. Run [`/workflow-configure-models`](../workflow-configure-models/SKILL.md). It asks for a reasoning budget, maps a model to each role, and writes a rule. The rule applies to new chats. Then it offers once each to generate a verification skill and a formal verification skill for the project, unless the project already has one.
3. Start a real task with `/workflow-run`, a goal, and a check that can pass or fail.

Installing changes nothing until the user invokes a skill. Only `/workflow-configure-models` loads from the user's words. The [README](../../README.md) and [guide page 1](../../docs/guide/01-setup.md) have the details. Offer to word their first prompt with them, per [`references/prompting.md`](references/prompting.md).

If cost is the worry, say where the tokens go and how to spend fewer. skillstack spends extra tokens on subagents and review panels. Rerun `/workflow-configure-models` and pick a smaller budget or cheaper models. A role set to `auto` or `inherit-parent` runs on the chat's model, which saves tokens when the chat runs on Auto or a cheaper model. A shorter panel list runs fewer subagents, one for each entry. Save `/workflow-run` for work that needs rigor.

skillstack is built for Cursor, and it also installs in Claude Code with `/plugin marketplace add johnmiroki/skillstack`, then `/plugin install skillstack@skillstack`. There, each command takes a `skillstack:` prefix, such as `/skillstack:workflow-run`. The [Claude Code adapter](../../docs/harness/claude-code.md) maps the Cursor names, and a step that needs a Cursor-only feature, such as Bugbot or Automations, is skipped with a one-line note.

Other tools can read the skills, because they use the Agent Skills format. But most workflow skills, including `/workflow-run`, `/investigate-implementation`, and `/explain-system`, spawn Cursor subagents, some with per-role models, and Custom Modes and `/loop` are Cursor features, so those parts may not work there.

## Start a task with `/workflow-run`

`/workflow-run` matches the task to a playbook, copies the playbook's steps into the todo list, and runs the other skills as the steps need them. A good prompt states the goal and how to tell it's done. It doesn't list skills, because a hand-written sequence tends to drop or reorder steps the playbook would keep. Read [`references/prompting.md`](references/prompting.md) before you help word one. [Guide page 2](../../docs/guide/02-workflow-run.md) has examples.

Whether `/workflow-run` stays on depends on how the user starts it:

- Enter on `/workflow-run` attaches the skill to one message. It fades as the chat moves on.
- Option+Enter on Mac or Alt+Enter on Windows, or Use as Mode from the skill entry, makes it a Custom Mode. It stays in context every turn until the user exits the mode, and it stays out of casual turns.
- Cursor's docs list Custom Modes in the Agents Window and the CLI. Elsewhere, start each new task with `/workflow-run`.

Link [Cursor's skills docs](https://cursor.com/docs/skills) when this comes up. Mid-chat, "new task" makes the mode match a fresh playbook. `/workflow-run` already uses `engineering-worker` for the subagents its playbook steps spawn. To get the same style from a subagent of your own, spawn it with `subagent_type: "engineering-worker"`.

## Pick a skill

The default answer is `/workflow-run`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less of something than the playbook gives. Read the skill before you recommend it, and give one example prompt.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`/workflow-run`](../workflow-run/SKILL.md) |
| Check that the agent understood their goal and the problem before it starts | [`/task-confirm-understanding`](../task-confirm-understanding/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`/task-refine-prompt`](../task-refine-prompt/SKILL.md) |
| Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`/task-reframe-concept`](../task-reframe-concept/SKILL.md) |
| Know how code works now, or where new code should live | [`/investigate-implementation`](../investigate-implementation/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`/investigate-rationale`](../investigate-rationale/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`/explain-system`](../explain-system/SKILL.md) |
| Catch up on their own recent work on a topic | [`/context-recall-history`](../context-recall-history/SKILL.md) |
| Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`/context-catch-up`](../context-catch-up/SKILL.md) |
| Catch up like `/context-catch-up`, in a short subtitled video of slides, with the waiting calls as text under it | [`/context-catch-up-video`](../context-catch-up-video/SKILL.md) |
| Know what a small diff could break outside itself | [`/investigate-change-impact`](../investigate-change-impact/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`/design-architecture`](../design-architecture/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`/design-compare-alternatives`](../design-compare-alternatives/SKILL.md) |
| Run parallel checks over slices, or race workers, as cloud agents | [`/execute-parallel`](../execute-parallel/SKILL.md) |
| Have different models review a diff and try to break it | [`/review-challenge-change`](../review-challenge-change/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`/execute-fix-test-first`](../execute-fix-test-first/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`/execute-typescript-standards`](../execute-typescript-standards/SKILL.md) |
| Strip comments before review, using a reviewer that didn't write them | [`/review-code-comments`](../review-code-comments/SKILL.md) |
| Clean AI tells out of prose | [`/write-edit-prose`](../write-edit-prose/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`/write-technical-docs`](../write-technical-docs/SKILL.md) |
| Hear the last reply again in plain words | [`/explain-simply`](../explain-simply/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`/verify-create-harness`](../verify-create-harness/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`/verify-maintain-harness`](../verify-maintain-harness/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`/verify-create-formal-model`](../verify-create-formal-model/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`/verify-maintain-formal-model`](../verify-maintain-formal-model/SKILL.md) |
| Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`/explain-formal-model`](../explain-formal-model/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`/verify-benchmark`](../verify-benchmark/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`/workflow-design-run`](../workflow-design-run/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`/context-log-decisions`](../context-log-decisions/SKILL.md) |
| Pick a model for each role and a reasoning budget | [`/workflow-configure-models`](../workflow-configure-models/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`/workflow-personalize`](../workflow-personalize/SKILL.md) |
| Turn what a finished task taught into skill edits | [`/skill-learn-from-session`](../skill-learn-from-session/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`/skill-prevent-repeat-errors`](../skill-prevent-repeat-errors/SKILL.md) |
| Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest by blinded ablation | [`/skill-optimize-instructions`](../skill-optimize-instructions/SKILL.md) |
| Build a page whose buttons wake a Grok Bot over a webhook | [`/execute-build-bot-ui`](../execute-build-bot-ui/SKILL.md) |
| Find their way around skillstack | `/workflow-help` |

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

Close calls:

- `/investigate-implementation` explains what the code does. `/investigate-rationale` explains the reasons. `/explain-system` runs one or both and explains the result plainly.
- `/design-compare-alternatives` gives every worker the same brief and merges the best parts. `/execute-parallel` splits work into slices or a race and returns one report.
- `/review-challenge-change` reviews the diff. `/investigate-change-impact` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `/context-recall-history` rebuilds context across recent chats. `/context-catch-up` covers only this chat since the user's last message. Resuming one specific chat or branch is the Session pickup playbook.
- `/workflow-design-run` designs one rigorous run. The Autonomous run playbook drives one task to a finish condition.
- `/skill-prevent-repeat-errors` starts from recurring agent mistakes and encodes fixes. `/skill-optimize-instructions` audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.

Not in skillstack:

- `/deslop`, `control-cli`, and `control-ui` ship in the `cursor-team-kit` plugin.
- `/loop` and `/create-skill` are Cursor built-ins.
- skillstack has no `/orchestrate` skill. If the slash menu shows `/orchestrate`, another plugin provides it.

## Playbooks and principles

Playbooks are step lists inside `/workflow-run`, not skills, so they have no slash command. Inside `/workflow-run`, describing the task picks one, and these phrases name one directly:

- "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there. It doesn't merge unless the user asks to merge, land, or ship.
- "land the stack" runs Shipping.
- "take over this branch" runs Session pickup.
- "pause safely" runs Pause safely.
- "full autopilot on this queue" runs Autopilot-full. "autopilot, don't merge" runs Autopilot-stack.
- "run the eval playbook" runs Eval.

Without `/workflow-run`, a phrase such as "babysit this pr" can start Cursor's own skill for the same job instead. The Playbooks section of [`workflow-run`](../workflow-run/SKILL.md) lists every playbook. [Guide page 6](../../docs/guide/06-verify-and-ship.md) covers opening, babysitting, and landing a PR.

skillstack has no planning skill. Cursor's Plan Mode works alongside it. For work that spans phases or stacked PRs, asking `/workflow-run` for a plan runs the [Multi-phase plan playbook](../workflow-run/playbooks/multi-phase-plan.md), which writes the plan and doesn't implement it. For a design question, the Prototype playbook or `/design-architecture` settles it in code first.

Principles are one-rule skills that `/workflow-run` reads and cites in its replies. The user rarely invokes one. They steer with the names instead, as in "apply prove it works. show me the real output." Typing `/principle-<name>` still loads one on demand. [Guide page 8](../../docs/guide/08-principles.md) lists them.

## Fix a run that went wrong

| Symptom | Fix |
|---|---|
| The mode stopped applying after a few turns | It was started with Enter. Start it as a Custom Mode, or start each task with `/workflow-run`. |
| A question got treated as the next step of the last task | Say "new task", or say the turn doesn't need the mode. |
| A new model choice had no effect | The rule from `/workflow-configure-models` applies to new chats. Start one. |
| Runs cost more than expected | See the cost paragraph under Get set up. |
| A skill didn't load on its own | Only `/workflow-configure-models` loads from the user's words. The others load when the user types them or when `/workflow-run` runs them, and it doesn't run every skill. |
| Parallel agents overwrote each other | Give each agent its own worktree, or run them as cloud agents, which each get their own machine. |
| An overnight run moved but finished nothing | `/loop` needs a check that can pass or fail, not a duration. See [guide page 7](../../docs/guide/07-overnight.md). |
| The reply claims success from a green build | Ask for the real command, flow, stored value, or profile. That's the prove-it-works principle. |

For a run that drifts, [`references/prompting.md`](references/prompting.md) has one-line steers. [Guide page 10](../../docs/guide/10-recipes-and-pitfalls.md) has more pitfalls and the recipes worth copying.

## Make skillstack my own

- [`/workflow-personalize`](../workflow-personalize/SKILL.md) drafts a personal mode skill from the user's own history, to use alongside `/workflow-run`.
- [`/skill-learn-from-session`](../skill-learn-from-session/SKILL.md) after a session turns its lessons into skill edits the user approves.
- `/workflow-run write a skill for <workflow>` runs the authoring playbook. The eval playbook tests a skill change blind.
- Fix a misbehaving skill in its own PR, not inside the feature work where it went wrong.

[Guide page 9](../../docs/guide/09-make-it-yours.md) covers each of these.

## Reply

Lead with the answer. Give at most one example prompt in a code block, adapted from [`references/recipes.md`](references/recipes.md) when one fits, then the link to that file. Keep it short unless the user asked for the whole map.
