# Migration from pstack

Old identifiers are documented here, not installed as duplicate skills. Update prompts, bookmarks, personal workflows and skill links. The new plugin ID is `skillstack`; Claude Code uses the `skillstack:` prefix. The model configuration is isolated in `skillstack-models.mdc` / `skillstack-models.md`; if you want to carry over previous choices, copy your old file to the new name and run `workflow-configure-models` to review them. Existing role keys (e.g. arena runners) are intentionally retained as a configuration compatibility contract.

| Original | Skillstack |
| --- | --- |
| `poteto-mode` | [`workflow-run`](../skills/workflow-run/SKILL.md) |
| `poteto-help` | [`workflow-help`](../skills/workflow-help/SKILL.md) |
| `setup-pstack` | [`workflow-configure-models`](../skills/workflow-configure-models/SKILL.md) |
| `figure-it-out` | [`workflow-design-run`](../skills/workflow-design-run/SKILL.md) |
| `automate-me` | [`workflow-personalize`](../skills/workflow-personalize/SKILL.md) |
| `sharpen` | [`task-refine-prompt`](../skills/task-refine-prompt/SKILL.md) |
| `reframe` | [`task-reframe-concept`](../skills/task-reframe-concept/SKILL.md) |
| `in-your-own-words` | [`task-confirm-understanding`](../skills/task-confirm-understanding/SKILL.md) |
| `how` | [`investigate-implementation`](../skills/investigate-implementation/SKILL.md) |
| `why` | [`investigate-rationale`](../skills/investigate-rationale/SKILL.md) |
| `blast-radius` | [`investigate-change-impact`](../skills/investigate-change-impact/SKILL.md) |
| `architect` | [`design-architecture`](../skills/design-architecture/SKILL.md) |
| `arena` | [`design-compare-alternatives`](../skills/design-compare-alternatives/SKILL.md) |
| `swarm` | [`execute-parallel`](../skills/execute-parallel/SKILL.md) |
| `tdd` | [`execute-fix-test-first`](../skills/execute-fix-test-first/SKILL.md) |
| `typescript-best-practices` | [`execute-typescript-standards`](../skills/execute-typescript-standards/SKILL.md) |
| `make-bot-ui` | [`execute-build-bot-ui`](../skills/execute-build-bot-ui/SKILL.md) |
| `benchmark-checklist` | [`verify-benchmark`](../skills/verify-benchmark/SKILL.md) |
| `create-verification-skill` | [`verify-create-harness`](../skills/verify-create-harness/SKILL.md) |
| `maintain-verification-skill` | [`verify-maintain-harness`](../skills/verify-maintain-harness/SKILL.md) |
| `create-formal-verification-skill` | [`verify-create-formal-model`](../skills/verify-create-formal-model/SKILL.md) |
| `maintain-formal-verification-skill` | [`verify-maintain-formal-model`](../skills/verify-maintain-formal-model/SKILL.md) |
| `interrogate` | [`review-challenge-change`](../skills/review-challenge-change/SKILL.md) |
| `no-comments` | [`review-code-comments`](../skills/review-code-comments/SKILL.md) |
| `recall` | [`context-recall-history`](../skills/context-recall-history/SKILL.md) |
| `ketchup` | [`context-catch-up`](../skills/context-catch-up/SKILL.md) |
| `ketchup-video` | [`context-catch-up-video`](../skills/context-catch-up-video/SKILL.md) |
| `show-me-your-work` | [`context-log-decisions`](../skills/context-log-decisions/SKILL.md) |
| `bro` | [`explain-simply`](../skills/explain-simply/SKILL.md) |
| `teach` | [`explain-system`](../skills/explain-system/SKILL.md) |
| `statechart` | [`explain-formal-model`](../skills/explain-formal-model/SKILL.md) |
| `unslop` | [`write-edit-prose`](../skills/write-edit-prose/SKILL.md) |
| `technical-writing` | [`write-technical-docs`](../skills/write-technical-docs/SKILL.md) |
| `reflect` | [`skill-learn-from-session`](../skills/skill-learn-from-session/SKILL.md) |
| `correct` | [`skill-prevent-repeat-errors`](../skills/skill-prevent-repeat-errors/SKILL.md) |
| `no-prose` | [`skill-optimize-instructions`](../skills/skill-optimize-instructions/SKILL.md) |

Agent IDs: `poteto-agent` becomes `engineering-worker`; `comment-sicko` becomes `comment-reviewer`. Existing internal statechart script names are unchanged. The three separate Benny automation skill IDs are unchanged.
