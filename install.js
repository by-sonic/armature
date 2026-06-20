#!/usr/bin/env node
// armature installer: ставит skill в ~/.claude/skills/armature и регистрирует PreToolUse hook.
const fs = require('fs');
const path = require('path');
const os = require('os');

const HOME = os.homedir();
const SKILL_DIR = path.join(HOME, '.claude', 'skills', 'armature');
const HOOK_SRC = path.join(__dirname, 'hook', 'armature-hook.js');
const HOOK_DST = path.join(HOME, '.claude', 'hooks', 'armature-hook.js');
const SETTINGS = path.join(HOME, '.claude', 'settings.json');

function copyInto(dir) {
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'SKILL.md'), path.join(dir, 'SKILL.md'));
  const refSrc = path.join(__dirname, 'references');
  const refDst = path.join(dir, 'references');
  fs.mkdirSync(refDst, { recursive: true });
  for (const f of fs.readdirSync(refSrc)) {
    fs.copyFileSync(path.join(refSrc, f), path.join(refDst, f));
  }
}

function registerHook() {
  fs.mkdirSync(path.dirname(HOOK_DST), { recursive: true });
  fs.copyFileSync(HOOK_SRC, HOOK_DST);
  let settings = {};
  if (fs.existsSync(SETTINGS)) settings = JSON.parse(fs.readFileSync(SETTINGS, 'utf8'));
  settings.hooks = settings.hooks || {};
  settings.hooks.PreToolUse = settings.hooks.PreToolUse || [];
  const cmd = `node "${HOOK_DST}"`;
  const already = settings.hooks.PreToolUse.some(
    (h) => (h.hooks || []).some((x) => x.command === cmd)
  );
  if (!already) {
    settings.hooks.PreToolUse.push({
      matcher: 'Write|Edit|MultiEdit',
      hooks: [{ type: 'command', command: cmd }],
    });
  }
  fs.writeFileSync(SETTINGS, JSON.stringify(settings, null, 2));
}

copyInto(SKILL_DIR);
registerHook();
console.log('armature installed: skill →', SKILL_DIR, '| hook → settings.json (PreToolUse)');
console.log('Restart Claude Code so the hook loads.');
