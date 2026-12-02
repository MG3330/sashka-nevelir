'use strict';
const ideas = [
  {
    id: 'tractor', title: 'Переехать инструменты трактором',
    scene: 'Показать инструменты до и после проезда трактора. Сравнить, что уцелело.',
    setup: 'Смиловичский колледж. Нужен трактор.'
  },
  {
    id: 'shot', title: 'Проверить живучесть электроинструментов после выстрела',
    scene: 'Показать состояние инструментов после выстрела и сравнить, какой лучше пережил испытание.',
    setup: 'Ружьё и установка для запуска стрелковых тарелок.'
  },
  { id: 'ice', title: 'Сравнение ледобуров' },
  {
    id: 'car-grinders', title: 'Тест болгарок на машине',
    scene: 'Разрезаем машину на несколько частей. Сравниваем несколько видов болгарок.',
    setup: 'Используем ту же машину, в которую вкручивали саморезы.'
  },
  {
    id: "one-battery",
    title: "Одна батарея — сколько готовой работы?",
    scene: "На одном заряде по очереди выполняем домашние дела: пилой заготавливаем деревянные бруски, шуруповёртом собираем секции, перфоратором делаем отверстия заданной глубины. Повторяем одинаковый набор задач у двух производителей и сравниваем объём готовой работы.",
    models: "Пила, шуруповёрт и перфоратор TNYAN и SunYoung. Конкретные модели уточнить.",
    setup: "Подготовить одинаковые материалы, размеры брусков, секции и глубину отверстий. Один полностью заряженный совместимый аккумулятор на комплект каждого производителя, переносим его между инструментами. До съёмки согласовать параметры сравниваемых аккумуляторов."
  },
  {
    id: "giveaway",
    title: "Розыгрыш для подписчиков",
    scene: "Саша объявляет розыгрыш и показывает приз. Для участия зритель пишет комментарий и отмечает друга, которому это было бы интересно. В назначенный день случайным образом через рандомайзер выбираем одного или нескольких победителей и объявляем результаты.",
    models: "Приз и модель техники уточняются.",
    setup: "Предварительная механика: комментарий с отметкой друга; случайный выбор среди участников, выполнивших условия. Уточнить приз, сроки, число победителей, учёт повторных комментариев и порядок передачи приза."
  }
];

const covers = {
  giveaway: { image: 'giveaway.jpg', alt: 'Инструменты из материалов канала', teaser: 'Отметь друга в комментарии. Победителей выберет рандомайзер. Механика уточняется.' },
  tractor: { image: 'tractor.jpg', alt: 'Крупное колесо трактора', teaser: 'Проезд трактора и проверка того, что уцелело.' },
  shot: { image: 'targets.jpg', alt: 'Оранжевые тарелки для стендовой стрельбы', teaser: 'Сравниваем состояние инструментов после выстрела.' },
  ice: { image: 'ice.jpg', alt: 'Ледобур на замёрзшем водоёме', teaser: 'Сравнение ледобуров. Условия испытания предстоит определить.' },
  'car-grinders': { image: 'car.jpg', alt: 'Болгарка режет кузов автомобиля', teaser: 'Несколько болгарок и машина из выпуска с саморезами.' },
  'one-battery': { image: 'tool.jpg', alt: 'Перфоратор из материалов канала', teaser: 'Бруски, сборка секций и отверстия. TNYAN против SunYoung.' }
};

const storageKey = 'sashka-shoot-selection';
let saved = [];
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(stored)) saved = stored;
} catch {}
const selected = new Set(saved.filter(id => ideas.some(idea => idea.id === id)));
const packing = document.querySelector('#packing');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderPacking() {
  packing.replaceChildren();
  const chosen = ideas.filter(idea => selected.has(idea.id));
  document.querySelector('#selected-count').textContent = chosen.length;
  if (!chosen.length) {
    packing.append(element('p', 'Отметь нужные карточки — здесь соберётся список техники и подготовки для выбранных роликов.'));
    return;
  }
  for (const { title, models, setup } of chosen) {
    const section = element('section');
    const list = element('ul');
    list.append(element('li', models || 'Уточнить модели инструментов'));
    list.append(element('li', setup || 'Уточнить место и что взять на съёмку'));
    section.append(element('strong', title), list);
    packing.append(section);
  }
}

document.querySelector('#idea-count').textContent = ideas.length + ' идей';

for (const idea of ideas) {
  const card = element('article', null, 'idea');
  const details = element('details');
  const summary = element('summary', null, 'idea-title');
  const cover = covers[idea.id];
  const image = element('img', null, 'cover');
  image.src = cover.image;
  image.alt = cover.alt;
  image.loading = 'lazy';
  image.width = 960;
  image.height = 540;
  const copy = element('span', null, 'cover-copy');
  copy.append(
    element('span', 'Идея ролика', 'idea-label'),
    element('h3', idea.title),
    element('span', cover.teaser, 'teaser'),
    element('span', 'Сцен-план и детали', 'disclosure')
  );
  summary.append(image, copy);
  card.id = idea.id;
  const body = element('div', null, 'idea-body');
  const fields = element('dl');
  for (const [label, value] of [
    ['Короткий сцен-план', idea.scene],
    ['Модели техники', idea.models],
    ['Реализация', idea.setup]
  ]) {
    fields.append(element('dt', label), element('dd', value || 'Пока не указано'));
  }
  const check = element('label', null, 'check');
  const input = element('input');
  input.type = 'checkbox';
  input.checked = selected.has(idea.id);
  input.addEventListener('change', () => {
    if (input.checked) selected.add(idea.id);
    else selected.delete(idea.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...selected])); } catch {}
    renderPacking();
  });
  check.append(input, 'В список на съёмку');
  body.append(fields);
  details.append(summary, body);
  card.append(details, check);
  document.querySelector('#ideas').append(card);
}

renderPacking();
