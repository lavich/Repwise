## 1. Данные

- [x] 1.1 В `src/domain/exercises.ts` заменить `singleSide` на `oneSide(id, label, ...bands)`; перевести на него ступени приседаний, `single-leg-L2` ягодичного моста и `one-arm-*` разгибаний (идентификаторы, подписи, ленты прежние). Проверка: параметризованный тест — `perSide === true` у всех ступеней `one-arm-*`, `single-leg*` и приседаний на одной ноге и ни у одной ступени `band()` или двуручной; `PREVIOUS_STEP_IDS` в `exercises.test.ts` расширен прежними id ступеней `single-leg-L2` и `one-arm-*`.
- [x] 1.2 Тяга сидя, тяга в наклоне, сгибания рук: четыре ступени `one-arm-*` после `BAND_LADDER`; тексты. Проверка: строки в `it.each` «ends with its heaviest variants» (`exercises.test.ts:69-77`) для трёх упражнений.
- [x] 1.3 Жим над головой: `one-arm-L2`, `one-arm-L3` после `L3`; тексты. Проверка: строка в `it.each` «ends with its heaviest variants»; тест `ends the overhead press…` (`exercises.test.ts:65-67`) обновить: `['L1','L2','L3','one-arm-L2','one-arm-L3']`.
- [x] 1.4 Румынская тяга: `single-leg`, `single-leg-L1`, `single-leg-L2`, `single-leg-L3` после `L2+L3`; тексты. Проверка: строка в `it.each` «ends with its heaviest variants» и тест `bands` каждой ступени (без ленты у `single-leg`).
- [x] 1.5 Тест `createSession`: ступень `one-arm-L2` тяги сидя и `single-leg-L2` моста дают `perSide: true`, стартовые ступени — `false`. Проверка: `src/domain/session.test.ts`; тяга сидя — тренировка `A`, мост — `B`.

## 2. Проверка

- [x] 2.1 `openspec validate single-side-steps --strict` и `npm run check` проходят. Основную спецификацию обновляет архивация.
