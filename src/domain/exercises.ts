import type { BandLevel, Exercise, ExerciseId, LoadStep } from './types'

// Ids list bands from the lightest, as saved by earlier versions; labels keep the given order, the strongest band first.
const band = (...bands: BandLevel[]): LoadStep => ({ id: [...bands].sort().join('+'), label: bands.join('+'), bands })
const variant = (id: string, label: string, ...bands: BandLevel[]): LoadStep => ({ id, label, bands })
const oneSide = (id: string, label: string, ...bands: BandLevel[]): LoadStep => ({ id, label, bands, perSide: true })

// L1+L2 pulls about the same as L3, so only pairs with L3 extend the ladder.
const BAND_LADDER = [band('L1'), band('L2'), band('L3'), band('L3', 'L1'), band('L3', 'L2')]

const ONE_ARM_STEPS = [
  oneSide('one-arm-L2', 'Одна рука с L2', 'L2'),
  oneSide('one-arm-L3', 'Одна рука с L3', 'L3'),
  oneSide('one-arm-L1+L3', 'Одна рука с L3+L1', 'L3', 'L1'),
  oneSide('one-arm-L2+L3', 'Одна рука с L3+L2', 'L3', 'L2'),
]

const ONE_ARM_TIPS = [
  'Одной рукой: все повторы одной рукой, затем другой; повторы считайте по слабой руке.',
  'Анимация показывает вариант двумя руками — на ступенях одной рукой это лишь ориентир.',
]

const BAND_CHECK = 'Перед подходом проверьте ленту на надрывы и держите её подальше от лица.'
const TWO_BANDS = 'Две ленты складывайте рядом и берите вместе, чтобы обе натягивались одинаково.'
const FOOT_ANCHOR = 'Лента должна лежать под серединой стопы и не соскальзывать при натяжении.'

export const EXERCISES: Record<ExerciseId, Exercise> = {
  'band-squat': {
    id: 'band-squat',
    nameRu: 'Приседания с лентой',
    nameEn: 'Banded Squat',
    muscles: { primary: ['quads', 'glutes'], secondary: ['adductors', 'lower-back'] },
    summary: 'Базовое упражнение на ноги: лента нагружает подъём из приседа, после L3+L2 — приседания на одной ноге без ленты.',
    repRange: { min: 8, max: 12 },
    perSide: false,
    sets: 3,
    loadSteps: [
      ...BAND_LADDER,
      oneSide('single-leg-chair', 'Одна нога на стул'),
      oneSide('single-leg-support', 'Одна нога с опорой'),
      oneSide('pistol', 'Пистолет'),
    ],
    defaultStepId: 'L2',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы на ширине плеч. Заведите верхнюю часть петли за голову на верх спины, кисти держат ленту у плеч. В верхней точке лента должна быть слегка натянута — если провисает, поставьте стопы шире. Ступени на одной ноге — без ленты: встаньте на одну ногу, вторая вытянута вперёд. На стул — спиной к устойчивому стулу, с опорой — рядом с косяком или столом, пистолет — без опоры.',
    steps: [
      'Отведите таз назад и опуститесь до параллели бёдер с полом или чуть ниже.',
      'Колени идут по направлению носков, спина ровная.',
      'Мощно поднимитесь через всю стопу до полного выпрямления.',
      'Вместо шагов 1–3 на одной ноге: опускайтесь, пока не коснётесь стула (в пистолете — до полного приседа), и вставайте без толчка второй ногой. Выполните все повторы на одну ногу, затем на другую.',
    ],
    movement: 'Вниз — 2–3 секунды под контролем, вверх — быстрее. Пятки не отрываются от пола.',
    breathing: 'Вдох — при опускании, выдох — при подъёме.',
    commonMistakes: ['Колени сводятся внутрь.', 'Округление спины внизу.', 'Неполная амплитуда.'],
    tips: [
      'На ступенях на одной ноге повторы считайте по слабой ноге, колено идёт по направлению носка, а рукой опирайтесь только для равновесия.',
      'Анимация показывает присед на двух ногах с лентой — на ступенях на одной ноге это лишь ориентир.',
      FOOT_ANCHOR,
      TWO_BANDS,
      BAND_CHECK,
    ],
  },
  'push-up': {
    id: 'push-up',
    nameRu: 'Отжимания',
    nameEn: 'Push-up',
    muscles: { primary: ['chest', 'triceps'], secondary: ['front-delts', 'abs'] },
    summary: 'Главное жимовое упражнение. Нагрузка растёт от отжиманий от стула до отжиманий с лентой.',
    repRange: { min: 6, max: 12 },
    perSide: false,
    sets: 3,
    loadSteps: [
      variant('incline', 'От стула'),
      variant('floor', 'От пола'),
      variant('decline', 'Ноги на стуле'),
      variant('band-L1', 'С лентой L1', 'L1'),
      variant('band-L2', 'С лентой L2', 'L2'),
      variant('band-L3', 'С лентой L3', 'L3'),
    ],
    defaultStepId: 'floor',
    startingPosition:
      'Упор лёжа, кисти чуть шире плеч, тело — прямая линия от головы до пяток. Вариант с лентой: лента проходит по верху спины, концы петли прижаты ладонями к полу.',
    steps: [
      'Опуститесь, пока грудь почти не коснётся пола; локти под углом около 45° к телу.',
      'Выжмите себя вверх до прямых рук.',
    ],
    movement: 'Корпус и таз двигаются вместе, без прогиба в пояснице.',
    breathing: 'Вдох — при опускании, выдох — при выжимании.',
    commonMistakes: ['Провисание таза.', 'Локти разведены в стороны под 90°.', 'Неполная амплитуда.'],
    tips: ['Стул для отжиманий — устойчивый, без колёсиков, упирается в стену.', TWO_BANDS, BAND_CHECK],
  },
  'seated-band-row': {
    id: 'seated-band-row',
    nameRu: 'Тяга ленты сидя',
    nameEn: 'Seated Band Row',
    muscles: { primary: ['lats', 'upper-back'], secondary: ['biceps'] },
    summary: 'Горизонтальная тяга без креплений: лента обхватывает стопы; после L3+L2 — тяга одной рукой.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    loadSteps: [...BAND_LADDER, ...ONE_ARM_STEPS],
    defaultStepId: 'L2',
    startingPosition:
      'Сядьте на пол, ноги вперёд, колени слегка согнуты. Зацепите петлю за середину стоп. Намотайте ленту на кисти по одному обороту, чтобы при прямых руках она была слегка натянута. Одной рукой: возьмите ленту одной кистью с тем же числом оборотов, вторая рука лежит на колене.',
    steps: [
      'Сведите лопатки и тяните кисти к низу живота.',
      'Задержитесь на секунду в конечной точке.',
      'Медленно вытяните руки вперёд.',
    ],
    movement: 'Корпус почти неподвижен, тянут спина и руки, а не наклон назад.',
    breathing: 'Выдох — при тяге, вдох — при возврате.',
    commonMistakes: ['Раскачивание корпусом.', 'Плечи поднимаются к ушам.', 'Быстрый возврат без контроля.'],
    tips: [
      ...ONE_ARM_TIPS,
      'Каждый раз наматывайте ленту одинаково — иначе нагрузку разных тренировок не сравнить.',
      TWO_BANDS,
      BAND_CHECK,
    ],
  },
  'band-romanian-deadlift': {
    id: 'band-romanian-deadlift',
    nameRu: 'Румынская тяга с лентой',
    nameEn: 'Band Romanian Deadlift',
    muscles: { primary: ['hamstrings', 'glutes'], secondary: ['lower-back'] },
    summary: 'Наклон с прямой спиной: растягивает и нагружает заднюю поверхность бедра; после L3+L2 — тяга на одной ноге.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    loadSteps: [
      ...BAND_LADDER,
      oneSide('single-leg', 'Одна нога'),
      oneSide('single-leg-L1', 'Одна нога с L1', 'L1'),
      oneSide('single-leg-L2', 'Одна нога с L2', 'L2'),
      oneSide('single-leg-L3', 'Одна нога с L3', 'L3'),
    ],
    defaultStepId: 'L2',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы на ширине таза. Возьмитесь за петлю и намотайте её на кисти по два оборота, чтобы в положении стоя лента была натянута. На одной ноге: встаньте на опорную ногу, петля лежит под её стопой и держится обеими руками, свободная нога слегка согнута и стоит позади. Ступень «Одна нога» — без ленты, руки свободны.',
    steps: [
      'Слегка согните колени и отведите таз назад, опуская кисти вдоль ног.',
      'Опускайтесь, пока спина ровная и чувствуется растяжение задней поверхности бедра.',
      'Подайте таз вперёд и выпрямитесь, сжимая ягодицы.',
      'На одной ноге вместо шагов 1–3: наклоняйтесь, пока свободная нога тянется назад как продолжение корпуса, таз остаётся ровным, и выпрямляйтесь. Выполните все повторы на одну ногу, затем на другую.',
    ],
    movement: 'Движение — в тазобедренном суставе, угол в коленях почти не меняется.',
    breathing: 'Вдох — при наклоне, выдох — при подъёме.',
    commonMistakes: ['Округление спины.', 'Приседание вместо наклона.', 'Переразгибание поясницы вверху.'],
    tips: [
      'На одной ноге повторы считайте по слабой ноге; если теряете равновесие, придерживайтесь свободной рукой за опору.',
      'Анимация показывает вариант на двух ногах — на ступенях на одной ноге это лишь ориентир.',
      FOOT_ANCHOR,
      'Каждый раз наматывайте ленту одинаково.',
      TWO_BANDS,
      BAND_CHECK,
    ],
  },
  'band-overhead-press': {
    id: 'band-overhead-press',
    nameRu: 'Жим ленты над головой',
    nameEn: 'Band Overhead Press',
    muscles: { primary: ['front-delts'], secondary: ['side-delts', 'triceps', 'upper-back'] },
    summary: 'Вертикальный жим стоя на ленте; после L3 — жим одной рукой.',
    repRange: { min: 8, max: 12 },
    perSide: false,
    sets: 3,
    loadSteps: [
      band('L1'),
      band('L2'),
      band('L3'),
      oneSide('one-arm-L2', 'Одна рука с L2', 'L2'),
      oneSide('one-arm-L3', 'Одна рука с L3', 'L3'),
    ],
    defaultStepId: 'L1',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы на ширине таза. Возьмите петлю у плеч ладонями вперёд: лента идёт снаружи от предплечий. Одной рукой: возьмите ленту одной кистью у плеча, вторая рука свободна.',
    steps: [
      'Выжмите кисти вверх до прямых рук над головой.',
      'Медленно опустите к плечам.',
    ],
    movement: 'Пресс и ягодицы напряжены, поясница не прогибается.',
    breathing: 'Выдох — при жиме, вдох — при опускании.',
    commonMistakes: ['Прогиб в пояснице.', 'Жим вперёд, а не вверх.', 'Неполное выпрямление рук.'],
    tips: [...ONE_ARM_TIPS, FOOT_ANCHOR, TWO_BANDS, BAND_CHECK],
  },
  'band-biceps-curl': {
    id: 'band-biceps-curl',
    nameRu: 'Сгибания рук с лентой',
    nameEn: 'Band Biceps Curl',
    muscles: { primary: ['biceps'], secondary: [] },
    summary: 'Изолирующее упражнение на сгибатели рук; после L3+L2 — сгибания одной рукой.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    restSeconds: 60,
    loadSteps: [...BAND_LADDER, ...ONE_ARM_STEPS],
    defaultStepId: 'L1',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы на ширине таза. Возьмите петлю ладонями вперёд и намотайте на кисти по два оборота, чтобы при опущенных руках лента была натянута. Одной рукой: возьмите ленту одной кистью с тем же числом оборотов, вторая рука свободна.',
    steps: ['Согните руки, поднимая кисти к плечам.', 'Медленно опустите до почти прямых рук.'],
    movement: 'Локти прижаты к корпусу и не уходят вперёд.',
    breathing: 'Выдох — при сгибании, вдох — при опускании.',
    commonMistakes: ['Раскачивание корпусом.', 'Локти уходят вперёд.', 'Быстрое опускание.'],
    tips: [...ONE_ARM_TIPS, 'Каждый раз наматывайте ленту одинаково.', TWO_BANDS, BAND_CHECK],
  },
  'calf-raise': {
    id: 'calf-raise',
    nameRu: 'Подъёмы на носок',
    nameEn: 'Calf Raise',
    muscles: { primary: ['calves'], secondary: [] },
    summary: 'Подъёмы на носки с полной амплитудой.',
    repRange: { min: 10, max: 15 },
    perSide: true,
    sets: 3,
    restSeconds: 60,
    loadSteps: [
      variant('one-leg', 'Одна нога'),
      variant('one-leg-pause', 'С паузой вверху'),
      variant('one-leg-slow', 'С медленным опусканием'),
    ],
    defaultStepId: 'one-leg',
    startingPosition:
      'Встаньте носком на край ступеньки или толстой книги, пятка свободно опущена. Для равновесия слегка держитесь за стену или стол.',
    steps: [
      'Поднимитесь на носок как можно выше.',
      'Задержитесь на секунду (на ступени «с паузой» — на 2 секунды).',
      'Опустите пятку ниже уровня опоры (на ступени «с медленным опусканием» — за 3 секунды).',
    ],
    movement: 'Полная амплитуда важнее скорости.',
    breathing: 'Выдох — при подъёме, вдох — при опускании.',
    commonMistakes: ['Короткая амплитуда.', 'Пружинящие повторы.', 'Сильная опора на руки.'],
    tips: ['На ровном полу амплитуда короче — используйте ступеньку или книгу.'],
  },
  'reverse-crunch': {
    id: 'reverse-crunch',
    nameRu: 'Обратные скручивания',
    nameEn: 'Reverse Crunch',
    muscles: { primary: ['abs'], secondary: ['obliques'] },
    summary: 'Скручивание таза к груди лёжа на спине.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    restSeconds: 60,
    loadSteps: [
      variant('bent', 'Ноги согнуты'),
      variant('straight', 'Ноги выпрямлены'),
      variant('slow', 'С медленным опусканием'),
    ],
    defaultStepId: 'bent',
    startingPosition: 'Лёжа на спине, руки вдоль тела, бёдра вертикально, колени согнуты.',
    steps: [
      'Подкрутите таз и оторвите его от пола, подтягивая колени к груди. На ступени «ноги выпрямлены» ноги почти прямые, движение тяжелее.',
      'Медленно опустите таз (на ступени «с медленным опусканием» — за 3–4 секунды).',
    ],
    movement: 'Работает пресс, а не размах ног.',
    breathing: 'Выдох — при скручивании, вдох — при опускании.',
    commonMistakes: ['Махи ногами.', 'Отталкивание руками от пола.', 'Быстрое опускание.'],
    tips: ['Держите поясницу прижатой к полу при опускании.'],
  },
  'bulgarian-split-squat': {
    id: 'bulgarian-split-squat',
    nameRu: 'Болгарские выпады',
    nameEn: 'Bulgarian Split Squat',
    muscles: { primary: ['quads', 'glutes'], secondary: ['adductors', 'hamstrings'] },
    summary: 'Присед на одной ноге с опорой задней ноги на стул.',
    repRange: { min: 8, max: 12 },
    perSide: true,
    sets: 3,
    loadSteps: [
      variant('split-squat', 'Сплит-присед'),
      variant('bulgarian', 'Болгарский'),
      variant('band-L1', 'С лентой L1', 'L1'),
      variant('band-L2', 'С лентой L2', 'L2'),
      variant('band-L3', 'С лентой L3', 'L3'),
      variant('band-L1+L3', 'С лентой L3+L1', 'L3', 'L1'),
      variant('band-L2+L3', 'С лентой L3+L2', 'L3', 'L2'),
    ],
    defaultStepId: 'bulgarian',
    startingPosition:
      'Встаньте спиной к стулу на расстоянии большого шага, положите подъём задней стопы на сиденье. Сплит-присед — без стула, задняя нога на полу. С лентой: передняя стопа на ленте, петля на плечах.',
    steps: [
      'Опуститесь вниз, пока бедро передней ноги не станет параллельно полу.',
      'Поднимитесь, отталкиваясь передней ногой.',
      'Выполните все повторы на одну ногу, затем на другую.',
    ],
    movement: 'Корпус чуть наклонён вперёд, колено передней ноги по направлению носка.',
    breathing: 'Вдох — при опускании, выдох — при подъёме.',
    commonMistakes: ['Слишком короткая постановка.', 'Колено уходит внутрь.', 'Толчок задней ногой.'],
    tips: ['Вводите повторы слабой ноги.', 'Стул — устойчивый, без колёсиков.', TWO_BANDS],
  },
  'bent-over-band-row': {
    id: 'bent-over-band-row',
    nameRu: 'Тяга ленты в наклоне',
    nameEn: 'Bent-over Band Row',
    muscles: { primary: ['lats', 'upper-back'], secondary: ['biceps', 'lower-back'] },
    summary: 'Тяга к поясу в наклоне, стоя на ленте; после L3+L2 — тяга одной рукой.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    loadSteps: [...BAND_LADDER, ...ONE_ARM_STEPS],
    defaultStepId: 'L2',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы на ширине плеч. Наклонитесь вперёд с ровной спиной примерно на 45°. Намотайте ленту на кисти по два оборота, чтобы при опущенных руках она была натянута. Одной рукой: возьмите ленту одной кистью с тем же числом оборотов, свободной рукой обопритесь о бедро.',
    steps: [
      'Сведите лопатки и тяните кисти к поясу.',
      'Задержитесь на секунду.',
      'Медленно опустите руки.',
    ],
    movement: 'Угол наклона не меняется, локти идут назад вдоль корпуса.',
    breathing: 'Выдох — при тяге, вдох — при опускании.',
    commonMistakes: ['Выпрямление корпуса во время тяги.', 'Округление спины.', 'Рывки.'],
    tips: [...ONE_ARM_TIPS, FOOT_ANCHOR, 'Каждый раз наматывайте ленту одинаково.', TWO_BANDS, BAND_CHECK],
  },
  'sliding-leg-curl': {
    id: 'sliding-leg-curl',
    nameRu: 'Сгибания ног со скольжением',
    nameEn: 'Sliding Leg Curl',
    muscles: { primary: ['hamstrings'], secondary: ['glutes', 'calves'] },
    summary: 'Сгибание ног лёжа: пятки скользят по полу на полотенце.',
    repRange: { min: 8, max: 12 },
    perSide: false,
    sets: 3,
    loadSteps: [
      variant('bridge-hold', 'Две ноги с удержанием моста'),
      variant('full', 'Две ноги полностью'),
      variant('single-leg', 'Одна нога'),
    ],
    defaultStepId: 'bridge-hold',
    startingPosition:
      'Лёжа на спине, пятки на сложенном полотенце на гладком полу. На ковре — на пакете или бумажной тарелке. Поднимите таз в мост.',
    steps: [
      'Удерживая таз поднятым, медленно выпрямите ноги, скользя пятками от себя.',
      'Подтяните пятки обратно к ягодицам.',
      'Ступень «с удержанием моста»: выпрямляйте ноги только наполовину, таз всё время поднят. «Две ноги полностью»: ноги выпрямляются до конца, таз не касается пола.',
    ],
    movement: 'Таз не проваливается, работает задняя поверхность бедра.',
    breathing: 'Вдох — при выпрямлении ног, выдох — при сгибании.',
    commonMistakes: ['Провисание таза.', 'Слишком быстрое выпрямление ног.'],
    tips: ['На одной ноге вторая нога поднята вверх.'],
  },
  'band-lateral-raise': {
    id: 'band-lateral-raise',
    nameRu: 'Разведения рук с лентой',
    nameEn: 'Band Lateral Raise',
    muscles: { primary: ['side-delts'], secondary: ['upper-back'] },
    summary: 'Подъём рук в стороны стоя на ленте.',
    repRange: { min: 12, max: 20 },
    perSide: false,
    sets: 3,
    restSeconds: 60,
    loadSteps: [band('L1'), variant('L1-pause', 'L1 с паузой вверху', 'L1')],
    defaultStepId: 'L1',
    startingPosition:
      'Встаньте на ленту серединой стоп, стопы вместе. Возьмитесь за петлю с двух сторон у бёдер, руки опущены вдоль тела; лента слегка натянута.',
    steps: [
      'Поднимите руки в стороны до уровня плеч (на ступени «с паузой» задержитесь на 2 секунды).',
      'Медленно опустите.',
    ],
    movement: 'Локти слегка согнуты, ведёт локоть, а не кисть.',
    breathing: 'Выдох — при подъёме, вдох — при опускании.',
    commonMistakes: ['Подъём выше плеч.', 'Раскачивание корпусом.', 'Поднятые к ушам плечи.'],
    tips: [FOOT_ANCHOR, BAND_CHECK],
  },
  'banded-glute-bridge': {
    id: 'banded-glute-bridge',
    nameRu: 'Ягодичный мост с лентой',
    nameEn: 'Banded Glute Bridge',
    muscles: { primary: ['glutes'], secondary: ['hamstrings'] },
    summary: 'Мост с лентой поверх таза — основное упражнение на ягодицы.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    loadSteps: [
      band('L1'),
      band('L2'),
      band('L3'),
      oneSide('single-leg-L2', 'Одна нога с L2', 'L2'),
      band('L3', 'L1'),
      band('L3', 'L2'),
    ],
    defaultStepId: 'L2',
    startingPosition:
      'Лёжа на спине, колени согнуты, стопы на полу. Лента проходит поверх таза, концы петли прижаты ладонями к полу у таза. Если внизу лента провисает, намотайте её на кисти по одному обороту.',
    steps: [
      'Сожмите ягодицы и поднимите таз до прямой линии от плеч до колен.',
      'Задержитесь на 1–2 секунды.',
      'Медленно опустите таз.',
    ],
    movement: 'Таз поднимают ягодицы, а не поясница.',
    breathing: 'Выдох — при подъёме, вдох — при опускании.',
    commonMistakes: ['Прогиб в пояснице.', 'Колени разваливаются в стороны.', 'Нет паузы вверху.'],
    tips: [
      'На одной ноге вторая нога выпрямлена; все повторы на одну ногу, затем на другую, повторы считайте по слабой ноге.',
      'Анимация показывает вариант на двух ногах — на ступени на одной ноге это лишь ориентир.',
      TWO_BANDS,
      BAND_CHECK,
    ],
  },
  'band-overhead-triceps-extension': {
    id: 'band-overhead-triceps-extension',
    nameRu: 'Разгибания рук с лентой над головой',
    nameEn: 'Band Overhead Triceps Extension',
    muscles: { primary: ['triceps'], secondary: [] },
    summary: 'Разгибание рук над головой, стоя на ленте.',
    repRange: { min: 10, max: 15 },
    perSide: false,
    sets: 3,
    restSeconds: 60,
    loadSteps: [...BAND_LADDER, ...ONE_ARM_STEPS],
    defaultStepId: 'L1',
    startingPosition:
      'Встаньте одной стопой на конец ленты, другую ногу поставьте вперёд. Возьмите противоположный конец обеими руками за головой, локти направлены вверх. Одной рукой: возьмите конец ленты одной кистью за головой, локоть направлен вверх.',
    steps: ['Выпрямите руки над головой.', 'Медленно согните их за головой.'],
    movement: 'Локти неподвижны и направлены вверх, движутся только предплечья.',
    breathing: 'Выдох — при разгибании, вдох — при сгибании.',
    commonMistakes: ['Локти расходятся в стороны.', 'Прогиб в пояснице.'],
    tips: [...ONE_ARM_TIPS, FOOT_ANCHOR, TWO_BANDS, BAND_CHECK],
  },
  'dead-bug': {
    id: 'dead-bug',
    nameRu: 'Мёртвый жук',
    nameEn: 'Dead Bug',
    muscles: { primary: ['abs'], secondary: ['obliques'] },
    summary: 'Попеременное опускание противоположных руки и ноги с прижатой поясницей.',
    repRange: { min: 8, max: 12 },
    perSide: true,
    sets: 3,
    restSeconds: 60,
    loadSteps: [
      variant('legs', 'Только ноги'),
      variant('arms-legs', 'Руки и ноги'),
      variant('slow', 'С медленным опусканием'),
    ],
    defaultStepId: 'arms-legs',
    startingPosition:
      'Лёжа на спине, руки вытянуты вверх, ноги согнуты под 90° в тазобедренных и коленных суставах. Поясница прижата к полу.',
    steps: [
      'Опустите правую руку за голову и левую ногу вперёд почти до пола.',
      'Вернитесь и повторите другой парой. Левая и правая стороны вместе — один повтор. На ступени «только ноги» руки неподвижны.',
    ],
    movement: 'Поясница всё время прижата к полу.',
    breathing: 'Выдох — при опускании, вдох — при возврате.',
    commonMistakes: ['Поясница отрывается от пола.', 'Задержка дыхания.', 'Слишком быстрые движения.'],
    tips: ['Если поясница отрывается — уменьшите амплитуду.'],
  },
}

export function findStep(exerciseId: ExerciseId, stepId: string): LoadStep | undefined {
  return EXERCISES[exerciseId].loadSteps.find((step) => step.id === stepId)
}

export function stepIndex(exerciseId: ExerciseId, stepId: string): number {
  return EXERCISES[exerciseId].loadSteps.findIndex((step) => step.id === stepId)
}

export function isPerSide(exerciseId: ExerciseId, stepId: string): boolean {
  return findStep(exerciseId, stepId)?.perSide ?? EXERCISES[exerciseId].perSide
}

export function stepLabel(exerciseId: ExerciseId, stepId: string): string {
  return findStep(exerciseId, stepId)?.label ?? stepId
}
