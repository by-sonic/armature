# armature

[![License: MIT](https://img.shields.io/badge/License-MIT-7c5cff.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-00d4a8.svg)](https://claude.com/claude-code)
[![Зависимости](https://img.shields.io/badge/deps-0-blue.svg)](#)

🌐 **Лендинг:** https://by-sonic.github.io/armature/

UX-архитектор, который работает **перед** дизайн-скиллами.

Обычные дизайн-скиллы (`frontend-design`, `artifact-design`) умеют делать
интерфейсы красивыми, но не удобными — они сразу красят холст, пропуская UX.
`armature` строит каркас удобства до покраски: информационная архитектура,
layout-паттерн, потоки, состояния — на базе вшитых мировых UX-практик. Потом
отдаёт утверждённую структуру дизайн-скиллу как ограничение.

Метафора: armature — проволочный каркас, который скульптор собирает до глины и
краски. Мы строим каркас, дизайн-скиллы наносят «глину».

## Воронка (3 фазы)

1. **UX-направления** — 2-3 разных подхода (IA + layout + взаимодействия +
   обоснование по эвристикам/законам). Опц. live-ресерч под нестандартную задачу.
   Пользователь выбирает.
2. **Вайрфрейм** — выбранное направление как один серый лоу-фай HTML через
   Artifact, без цвета/бренда. Смотришь глазами, правишь, утверждаешь.
3. **Handoff** — утверждённая структура передаётся в `frontend-design` /
   `artifact-design` для покраски.

## База знаний

`references/` — вшитые практики: эвристики Нильсена, законы UX, паттерны
Material 3 / Apple HIG / Fluent, layout'ы по типам экранов, WCAG-структура.

## Установка

```bash
node install.js
```

Копирует skill в `~/.claude/skills/armature` и регистрирует лёгкий
`PreToolUse`-хук в `~/.claude/settings.json`. **Перезапусти Claude Code**, чтобы
хук подхватился.

Требуется Node.js и git.

## Как срабатывает

- **Авто-триггер:** `description` скилла заставляет Claude вызвать `armature` на
  любой UI-задаче до покраски.
- **Хук-страховка:** `PreToolUse` ловит запись UI-файлов
  (`.tsx/.jsx/.vue/.svelte/.html`) без пройденной UX-фазы и мягко напоминает
  запустить `armature`. Без `UserPromptSubmit` — нулевая латенси на сообщения.
  Маркер «UX-фаза пройдена» — `.armature/ux-passed` в папке проекта.

## Тесты

```bash
node hook/armature-hook.test.js   # → ok
```
