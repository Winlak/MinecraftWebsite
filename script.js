// Типы элементов каталога
const TYPE_PRODUCT = "product";
const TYPE_CASE = "case";
const SERVER_IP = "play.boostmine.ru";

const TERM_MULTIPLIER = {
  30: 1,
  60: 1.8,
  90: 2.5
};

// Каталог по режимам
const CATALOG = {
  grief: {
    products: [
      {
        id: "helper",
        name: "Хелпер",
        price: 100,
        commands: [
          "Взять кит - /helper",
          "Посмотреть инвентарь - /invsee (ник)",
          "Ползти - /crawling",
          "Авто-кликер - /autoclicker"
        ],
        bonuses: [
          "Просмотр чужих балансов без кд",
          "Бесплатный титул в чате",
          "Клановая система в подарок",
          "Уникальная печь",
          "Персональная помощь администрации",
          "В подарок рубли"
        ]
      },
      {
        id: "moder",
        name: "Модер",
        price: 250,
        commands: [
          "Телепорт - /tp",
          "Очистка инвентаря - /clear",
          "Проверка читов - /check"
        ],
        bonuses: [
          "Приоритетный вход",
          "Ускоренный откат кд",
          "Личный префикс в чате"
        ]
      },
      {
        id: "legend",
        name: "Легенда",
        price: 490,
        commands: [
          "Всё из Модер",
          "Рабочий стол - /workbench",
          "Мобильный эндер-сундук - /ec"
        ],
        bonuses: [
          "Уникальный цвет ника",
          "Повышенный лимит домов",
          "Ежедневный премиум-кит"
        ]
      },
      {
        id: "admin",
        name: "Админ",
        price: 900,
        commands: [
          "Полный набор команд",
          "Режим наблюдателя - /gm 3",
          "Временная бан-панель - /tempban"
        ],
        bonuses: [
          "Премиум поддержка 24/7",
          "Высший приоритет очереди",
          "Эксклюзивные кейсы"
        ]
      }
    ],
    cases: [
      {
        id: "case-1",
        name: "Кейс Старт",
        price: 100,
        commands: ["Монеты сервера", "Редкие ресурсы", "Стартовые бустеры"],
        bonuses: ["Единоразовая покупка", "Открытие сразу после оплаты"]
      },
      {
        id: "case-2",
        name: "Кейс Удача",
        price: 180,
        commands: [
          "Улучшенные ресурсы",
          "Ускорители развития",
          "Шанс на премиум-предмет"
        ],
        bonuses: ["Повышенные награды", "Единоразовая покупка"]
      },
      {
        id: "case-3",
        name: "Кейс Титан",
        price: 300,
        commands: ["Топовые ресурсы", "Редкий предмет", "Максимальный бустер"],
        bonuses: ["Высокий шанс редкой награды", "Единоразовая покупка"]
      }
    ]
  },
  anarchy: {
    products: [
      {
        id: "raider",
        name: "Рейдер",
        price: 130,
        commands: [
          "Ночной режим - /night",
          "Проверка клана - /clan info",
          "Личный набор - /kit raider"
        ],
        bonuses: [
          "Скидка на кейсы 5%",
          "Ускоренный респавн",
          "Персональная метка на карте"
        ]
      },
      {
        id: "destroyer",
        name: "Разрушитель",
        price: 330,
        commands: [
          "Личный варп - /warp",
          "Контроль территории - /claim",
          "Сканер сундуков - /scan"
        ],
        bonuses: [
          "Скидка на кейсы 10%",
          "Доп. слоты варпов",
          "Приоритетная поддержка"
        ]
      }
    ],
    cases: [
      {
        id: "case-4",
        name: "Кейс Рейд",
        price: 140,
        commands: ["Набор для рейда", "Тактические ресурсы", "Буст урона"],
        bonuses: ["Единоразовая покупка", "Быстрое открытие"]
      },
      {
        id: "case-5",
        name: "Кейс Война",
        price: 220,
        commands: [
          "Продвинутый боевой набор",
          "Ресурсы для клана",
          "Шанс на редкий трофей"
        ],
        bonuses: ["Повышенная ценность наград", "Единоразовая покупка"]
      }
    ]
  },
  survival: {
    products: [
      {
        id: "farmer",
        name: "Фермер",
        price: 90,
        commands: ["Авто-посев - /seed", "Быстрый инвентарь - /sort", "Домой - /home"],
        bonuses: [
          "Увеличенный размер привата",
          "Скидка на рынок 3%",
          "Еженедельный набор еды"
        ]
      },
      {
        id: "builder",
        name: "Строитель",
        price: 210,
        commands: [
          "Набор блоков - /kit build",
          "Мирный режим - /peace",
          "Отмена действия - /undo"
        ],
        bonuses: [
          "Расширенный лимит регионов",
          "Скидка на рынок 7%",
          "Уникальный значок профиля"
        ]
      }
    ],
    cases: [
      {
        id: "case-6",
        name: "Кейс Урожай",
        price: 110,
        commands: ["Семена и удобрения", "Бонус к ферме", "Ресурсы на старт"],
        bonuses: ["Единоразовая покупка", "Подходит для старта"]
      },
      {
        id: "case-7",
        name: "Кейс Архитектор",
        price: 200,
        commands: ["Редкие блоки", "Декор-комплект", "Буст строительства"],
        bonuses: ["Расширенный набор наград", "Единоразовая покупка"]
      }
    ]
  }
};

const dom = {
  productList: document.getElementById("productList"),
  caseList: document.getElementById("caseList"),
  selectedProduct: document.getElementById("selectedProduct"),
  descriptionBox: document.getElementById("descriptionBox"),
  sumBox: document.getElementById("sumBox"),
  serverTabs: document.getElementById("serverTabs"),
  termTabs: document.getElementById("termTabs"),
  payBtn: document.getElementById("payBtn"),
  modal: document.getElementById("purchaseModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalProduct: document.getElementById("modalProduct"),
  modalTerm: document.getElementById("modalTerm"),
  copyIpBtn: document.getElementById("copyIpBtn"),
  navPills: document.querySelectorAll(".nav-pills .nav-pill")
};

const state = {
  serverId: "grief",
  activeType: TYPE_PRODUCT,
  activeId: "helper",
  termDays: 30
};

// ---- Служебные функции ----
function getServerData(serverId = state.serverId) {
  return CATALOG[serverId] || { products: [], cases: [] };
}

function getItemsByType(type, serverId = state.serverId) {
  const serverData = getServerData(serverId);
  return type === TYPE_CASE ? serverData.cases : serverData.products;
}

function getFallbackSelection() {
  const products = getItemsByType(TYPE_PRODUCT);
  if (products.length) {
    return { type: TYPE_PRODUCT, id: products[0].id };
  }

  const cases = getItemsByType(TYPE_CASE);
  if (cases.length) {
    return { type: TYPE_CASE, id: cases[0].id };
  }

  return { type: TYPE_PRODUCT, id: "" };
}

function ensureSelection() {
  const list = getItemsByType(state.activeType);
  const existsInCurrentList = list.some((item) => item.id === state.activeId);

  if (existsInCurrentList) {
    return;
  }

  const fallback = getFallbackSelection();
  state.activeType = fallback.type;
  state.activeId = fallback.id;
}

function getActiveItem() {
  ensureSelection();
  if (!state.activeId) return null;

  const list = getItemsByType(state.activeType);
  const item = list.find((entry) => entry.id === state.activeId);

  if (!item) return null;
  return { ...item, type: state.activeType };
}

function formatRub(value) {
  return `${Math.round(value)}₽`;
}

function calculateTotal(item) {
  if (!item) return 0;
  if (item.type === TYPE_CASE) return item.price;

  const multiplier = TERM_MULTIPLIER[state.termDays] || 1;
  return item.price * multiplier;
}

function getInfoTitles(type) {
  if (type === TYPE_CASE) {
    return {
      commands: "Содержимое кейса:",
      bonuses: "Особенности кейса:"
    };
  }

  return {
    commands: "Доступные команды:",
    bonuses: "Доп. возможности:"
  };
}

// ---- Рендер интерфейса ----
function getListMarkup(items, type) {
  if (!items.length) {
    return "<p>Товары временно недоступны</p>";
  }

  return items
    .map((item) => {
      const isActive = state.activeType === type && state.activeId === item.id;
      return `
        <article class="item ${isActive ? "active" : ""}" data-item-type="${type}" data-item-id="${item.id}">
          <div class="item-left">
            <div class="avatar" aria-hidden="true"></div>
            <div class="item-name">${item.name}</div>
          </div>
          <div class="item-price"><span>Цена</span>${formatRub(item.price)}</div>
        </article>
      `;
    })
    .join("");
}

function renderServerTabs() {
  dom.serverTabs.querySelectorAll(".server-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.server === state.serverId);
  });
}

function renderLists() {
  const products = getItemsByType(TYPE_PRODUCT);
  const cases = getItemsByType(TYPE_CASE);

  dom.productList.innerHTML = getListMarkup(products, TYPE_PRODUCT);
  dom.caseList.innerHTML = getListMarkup(cases, TYPE_CASE);
}

function renderSelection() {
  const item = getActiveItem();
  if (!item) {
    dom.selectedProduct.innerHTML = '<div class="item-name">Товар не выбран</div>';
    return;
  }

  dom.selectedProduct.innerHTML = `
    <div class="avatar" aria-hidden="true"></div>
    <div class="item-name">${item.name}</div>
  `;
}

function renderDescription() {
  const item = getActiveItem();
  if (!item) {
    dom.descriptionBox.innerHTML = "<p>Информация временно недоступна</p>";
    return;
  }

  const titles = getInfoTitles(item.type);
  const commands = item.commands?.length ? item.commands : ["Информация обновляется"];
  const bonuses = item.bonuses?.length ? item.bonuses : ["Информация обновляется"];

  const commandsMarkup = commands.map((entry) => `<li>${entry}</li>`).join("");
  const bonusesMarkup = bonuses.map((entry) => `<li>${entry}</li>`).join("");

  dom.descriptionBox.innerHTML = `
    <h4>${titles.commands}</h4>
    <ul>${commandsMarkup}</ul>
    <h4>${titles.bonuses}</h4>
    <ul>${bonusesMarkup}</ul>
  `;
}

function renderSummary() {
  const item = getActiveItem();
  const total = calculateTotal(item);
  dom.sumBox.textContent = formatRub(total);
  dom.payBtn.disabled = !item;
}

function renderTermTabs() {
  const isCaseSelected = state.activeType === TYPE_CASE;

  dom.termTabs.querySelectorAll(".term-tab").forEach((tab) => {
    const days = Number(tab.dataset.days);
    tab.classList.toggle("active", days === state.termDays);
    tab.classList.toggle("disabled", isCaseSelected);
    tab.disabled = isCaseSelected;
  });
}

function renderModalPreview() {
  const item = getActiveItem();
  if (!item) {
    dom.modalProduct.innerHTML = "";
    dom.modalTerm.textContent = "Недоступно";
    return;
  }

  dom.modalProduct.innerHTML = `
    <article class="item active">
      <div class="item-left">
        <div class="avatar" aria-hidden="true"></div>
        <div class="item-name">${item.name}</div>
      </div>
      <div class="item-price"><span>Цена</span>${dom.sumBox.textContent}</div>
    </article>
  `;

  dom.modalTerm.textContent = item.type === TYPE_CASE ? "Единоразово" : `${state.termDays} дней`;
}

function renderAll() {
  renderServerTabs();
  renderLists();
  renderSelection();
  renderDescription();
  renderSummary();
  renderTermTabs();
  renderModalPreview();
}

// ---- Изменение состояния ----
function setServer(serverId) {
  state.serverId = serverId;
  const fallback = getFallbackSelection();
  state.activeType = fallback.type;
  state.activeId = fallback.id;
}

function setActiveItem(type, id) {
  state.activeType = type;
  state.activeId = id;
}

function openModal() {
  renderModalPreview();
  dom.modal.classList.add("open");
  dom.modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  dom.modal.classList.remove("open");
  dom.modal.setAttribute("aria-hidden", "true");
}

function markActiveNav(linkElement) {
  dom.navPills.forEach((pill) => pill.classList.remove("active"));
  linkElement.classList.add("active");
}

// ---- События ----
async function copyServerIp() {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    dom.copyIpBtn.textContent = "Адрес скопирован";
    setTimeout(() => {
      dom.copyIpBtn.textContent = "Скопировать айпи";
    }, 1300);
  } catch {
    dom.copyIpBtn.textContent = SERVER_IP;
    setTimeout(() => {
      dom.copyIpBtn.textContent = "Скопировать айпи";
    }, 2000);
  }
}

function bindEvents() {
  dom.serverTabs.addEventListener("click", (event) => {
    const tab = event.target.closest(".server-tab");
    if (!tab) return;

    setServer(tab.dataset.server);
    renderAll();
  });

  dom.termTabs.addEventListener("click", (event) => {
    const tab = event.target.closest(".term-tab");
    if (!tab || tab.disabled) return;

    state.termDays = Number(tab.dataset.days);
    renderAll();
  });

  dom.productList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-item-type][data-item-id]");
    if (!card) return;

    setActiveItem(TYPE_PRODUCT, card.dataset.itemId);
    renderAll();
  });

  dom.caseList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-item-type][data-item-id]");
    if (!card) return;

    setActiveItem(TYPE_CASE, card.dataset.itemId);
    renderAll();
  });

  dom.navPills.forEach((link) => {
    link.addEventListener("click", () => {
      markActiveNav(link);
    });
  });

  dom.payBtn.addEventListener("click", openModal);
  dom.closeModalBtn.addEventListener("click", closeModal);
  dom.copyIpBtn.addEventListener("click", copyServerIp);

  dom.modal.addEventListener("click", (event) => {
    if (event.target === dom.modal) {
      closeModal();
    }
  });
}

bindEvents();
renderAll();
