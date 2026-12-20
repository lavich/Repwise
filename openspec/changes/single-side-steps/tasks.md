## 1. Данные

- [ ] 1.1 В `src/domain/exercises.ts` заменить `singleSide` на `oneSide(id, label, ...bands)`; перевести на него ступени приседаний, `single-leg-L2` ягодичного моста и `one-arm-*` разгибаний (идентификаторы, подписи, ленты прежние). Проверка: тест — у всех этих ступеней `perSide === true`, идентификаторы из `PREVIOUS_STEP_IDS` на месте.
- [ ] 1.2 Тяга сидя, тяга в наклоне, сгибания рук: четыре ступени `one-arm-*` после `BAND_LADDER`; тексты. Проверка: тест порядка `['L1','L2','L3','L1+L3','L2+L3','one-arm-L2','one-arm-L3','one-arm-L1+L3','one-arm-L2+L3']`.
- [ ] 1.3 Жим над головой: `one-arm-L2`, `one-arm-L3` после `L3`; тексты. Проверка: тест порядка; тест `ends the overhead press…` обновить.
- [ ] 1.4 Румынская тяга: `single-leg`, `single-leg-L1`, `single-leg-L2`, `single-leg-L3` после `L2+L3`; тексты. Проверка: тест порядка и `bands` каждой ступени.
- [ ] 1.5 Тест `createSession`: ступень `one-arm-L2` тяги сидя и `single-leg-L2` моста дают `perSide: true`, стартовые ступени — `false`. Проверка: `src/domain/session.test.ts`.

## 2. Проверка

- [ ] 2.1 `openspec validate single-side-steps --strict` и `npm run check` проходят. Основную спецификацию обновляет архивация.
