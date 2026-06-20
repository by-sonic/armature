const assert = require('assert');
const { decide } = require('./armature-hook');

// UI-запись без маркера → нудж
assert.ok(decide({ tool_name: 'Write', tool_input: { file_path: 'src/App.tsx' } }, false));
// UI-запись С маркером → молчим
assert.strictEqual(decide({ tool_name: 'Write', tool_input: { file_path: 'src/App.tsx' } }, true), null);
// не-UI файл → молчим
assert.strictEqual(decide({ tool_name: 'Write', tool_input: { file_path: 'README.md' } }, false), null);
// не-write инструмент → молчим
assert.strictEqual(decide({ tool_name: 'Read', tool_input: { file_path: 'src/App.tsx' } }, false), null);
// прочие UI-расширения и инструменты
assert.ok(decide({ tool_name: 'Edit', tool_input: { file_path: 'x.vue' } }, false));
assert.ok(decide({ tool_name: 'MultiEdit', tool_input: { file_path: 'x.svelte' } }, false));
assert.ok(decide({ tool_name: 'Write', tool_input: { file_path: 'page.jsx' } }, false));
assert.ok(decide({ tool_name: 'Write', tool_input: { file_path: 'index.html' } }, false));
// пустой/битый input → молчим, не падаем
assert.strictEqual(decide({}, false), null);

console.log('ok');
