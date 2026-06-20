#!/usr/bin/env node
// armature PreToolUse hook: мягкий нудж запустить UX-фазу перед покраской UI-файла.
const fs = require('fs');

const UI_EXT = /\.(tsx|jsx|vue|svelte|html)$/i;
const MARKER = '.armature/ux-passed';
const WRITE_TOOLS = ['Write', 'Edit', 'MultiEdit'];

function decide(input, markerExists) {
  if (!input || !WRITE_TOOLS.includes(input.tool_name)) return null;
  const fp = input.tool_input && input.tool_input.file_path;
  if (!fp || !UI_EXT.test(fp)) return null;
  if (markerExists) return null;
  return `armature: ты пишешь UI-файл (${fp}) без пройденной UX-фазы. ` +
    `Запусти skill armature (UX-направления → вайрфрейм) ДО покраски, ` +
    `либо подтверди что структура уже продумана.`;
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', (d) => (raw += d));
  process.stdin.on('end', () => {
    let input = {};
    try { input = JSON.parse(raw); } catch { /* битый stdin → input={} → decide вернёт null */ }
    const msg = decide(input, fs.existsSync(MARKER));
    if (msg) {
      process.stdout.write(JSON.stringify({
        hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: msg },
      }));
    }
    process.exit(0);
  });
}

module.exports = { decide, UI_EXT };
