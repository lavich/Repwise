## 1. Данные и признак «на сторону»

- [x] 1.1 В `src/domain/types.ts` добавить необязательное `LoadStep.perSide`; в `src/domain/exercises.ts` — `isPerSide(exerciseId, stepId)`. Проверка: тест — по умолчанию берётся признак упражнения, у ступени `perSide` его переопределяет.
- [x] 1.2 В `loadSteps` приседаний с лентой после `L2+L3` добавить `single-leg-chair`, `single-leg-support`, `pistol` (`perSide: true`, без лент); дополнить `summary`, `startingPosition`, `steps`, `tips`. Проверка: тест порядка `['L1','L2','L3','L1+L3','L2+L3','single-leg-chair','single-leg-support','pistol']`, у новых ступеней `bands.length === 0`, стартовая `L2`, прежние идентификаторы в `PREVIOUS_STEP_IDS`; `band-squat` в списке «заканчивается тяжёлыми вариантами» (`exercises.test.ts:55`).
- [x] 1.3 В `src/domain/session.ts` снимок `perSide` брать через `isPerSide`. Проверка: тест — сессия на `pistol` получает `perSide: true`, на `L2` — `false`.

## 2. Экраны

- [x] 2.1 `DashboardScreen.tsx` и `ProgressScreen.tsx` (строка истории) подписывают диапазон по ступени. Проверка: типы и сборка; скриншот экранов не снимался.
- [x] 2.2 Тест прогрессии: на `single-leg-chair` не дотянул до нижней границы → предложение `L2+L3`; все подходы на верхней границе на `pistol` → «верхняя ступень».

## 3. Проверка

- [x] 3.1 `openspec validate single-leg-squat-steps --strict` и `npm run check` проходят. Основную спецификацию `exercise-library` обновляет архивация.
