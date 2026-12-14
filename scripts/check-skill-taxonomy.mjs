#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const migration = JSON.parse(readFileSync(join(root, "docs/skill-names.json"), "utf8"));
const names = readdirSync(join(root, "skills")).filter(n => existsSync(join(root, "skills", n, "SKILL.md")));
const mapped = Object.values(migration.skills);
assert.equal(mapped.length, 36);
assert.equal(new Set(mapped).size, mapped.length);
assert.deepEqual(names.filter(n => !n.startsWith("principle-")).sort(), mapped.sort());
assert.equal(names.filter(n => n.startsWith("principle-")).length, 24);
for (const name of names) {
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(name.length <= 64);
  const canonical = readFileSync(join(root, "skills", name, "SKILL.md"), "utf8");
  const generated = readFileSync(join(root, "harness/skillstack/claude-code/skills", name, "SKILL.md"), "utf8");
  for (const body of [canonical, generated]) {
    assert.equal(body.match(/^name:\s*(.+)$/m)?.[1], name);
  }
}
for (const name of Object.keys(migration.skills)) {
  assert.ok(!existsSync(join(root, "skills", name)), "Old skill directory remains: " + name);
}
for (const agent of Object.values(migration.agents)) {
  assert.ok(existsSync(join(root, "agents", agent + ".md")));
}
assert.equal(readdirSync(join(root, "skills/workflow-run/playbooks")).filter(n => n.endsWith(".md")).length, 22);
console.log("60 canonical skills, 36 unique migrated names, 24 principles, 22 playbooks and agent IDs validated.");
