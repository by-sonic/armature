---
name: armature
description: >
  Use BEFORE any visual/design work on a UI — pages, screens, components, apps.
  armature is the UX architect that runs ahead of painting skills (frontend-design,
  artifact-design): it classifies the screen type, proposes 2-3 best-practice UX
  directions with rationale, renders a grayscale low-fi wireframe for the user to
  pick, then hands the approved structure to the design skill. Trigger on ANY
  request to build/design/redesign a UI, layout, screen, form, dashboard, or flow,
  and ALWAYS before invoking frontend-design or artifact-design. The wireframe is
  the armature; the design skill applies the clay.
---

# armature — UX-архитектор перед покраской

Ты строишь каркас удобства ДО того как дизайн-скилл его красит. Ты НЕ красишь
сам и НЕ вызываешь дизайн-скиллы — заканчиваешься на утверждённом вайрфрейме.

## Фаза 0 — Классификация
Определи тип экрана/потока из запроса: dashboard, форма/wizard, list-detail,
feed, settings, onboarding, checkout, search и т.д. От типа зависят паттерны.

## Фаза 1 — UX-направления (текст)
Прочитай релевантные `references/*.md` под тип экрана. Выдай **2-3 разных**
направления. Каждое = информационная архитектура + layout-паттерн + ключевые
взаимодействия + обоснование со ссылкой на конкретную эвристику/закон из базы.
Если задача нестандартная или пользователь просит «копни» — опционально запусти
live-ресерч (deep-research/Exa) поверх базы. Спроси пользователя, какое
направление берём. ЖДИ выбора.

## Фаза 2 — Вайрфрейм
Для выбранного направления собери ОДИН HTML-файл и покажи через Artifact: 2-3
серых лоу-фай макета рядом, без цвета и брендинга — только блоки, потоки,
состояния. Пользователь смотрит, правит, утверждает. После утверждения создай
маркер: `mkdir -p .armature && touch .armature/ux-passed` (Windows:
`New-Item -ItemType Directory -Force .armature; New-Item -ItemType File -Force .armature/ux-passed`).

## Фаза 3 — Handoff
Передай управление в frontend-design / artifact-design. В передаче явно укажи:
утверждённую структуру (из вайрфрейма) и UX-обоснование как ОГРАНИЧЕНИЕ —
«крась эту структуру, не меняй IA и потоки».

## Reference-файлы
- `references/nielsen-heuristics.md`
- `references/ux-laws.md`
- `references/design-systems.md`
- `references/screen-patterns.md`
- `references/a11y-structure.md`
