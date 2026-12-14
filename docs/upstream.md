# Upstream provenance

Skillstack is derived from [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack), upstream commit `0a7e681e52d45436846fd182ca728e7d5b5f7435`, under the original MIT license in [LICENSE](../LICENSE). The original skill behavior, bundled scripts and fixture files are retained; semantic names, integration paths, plugin identity and documentation are adapted. This project is independent and is not affiliated with or endorsed by Cursor or the original author.

## External dependencies

- Cursor's `cursor-team-kit` supplies `deslop`, `control-cli`, and `control-ui`; install it separately when using these workflows. `loop` and `create-skill` are Cursor built-ins. Skillstack does not provide these tools.
- Claude Code uses the generated harness and its explicit adapter; unsupported Cursor-only operations are skipped as documented.
- Other harnesses can read canonical Agent Skills files; no Codex or OpenCode orchestration adapter has been validated in this release.
- Benny is a dormant opt-in automation pack and requires its own Slack/tracker/app-control setup.

## Updating upstream

Review upstream changes against the recorded commit, map identifiers using `skill-names.json`, port only relevant changes, regenerate the harness, validate references and run tests. Never overwrite the canonical tree with the generated copy.
