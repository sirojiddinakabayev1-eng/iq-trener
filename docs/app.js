// IQ Trener Mini App | (c) 2026 @srjdnusa. Barcha huquqlar himoyalangan.
const tga = window.Telegram?.WebApp;
tga?.ready(); tga?.expand(); tga?.setHeaderColor?.("#08090b"); tga?.setBackgroundColor?.("#08090b");

const I = {
uz:{home:"Test",train:"Trener",rate:"Reyting",tour:"Turnir",prof:"Profil",admin:"Admin",
title:"Aql darajangizni aniqlang",sub:"30 savol · osondan murakkabga · 30 daqiqa",start:"IQ testni boshlash",
free:"Hammasi bepul, cheklovsiz.",note:"Ball mashq uchun taxminiy baho, tibbiy xulosa emas.",
ready:"Natijangiz tayyor!",high:"IQ darajangiz yuqori!",unlockHint:"Ko'rish uchun Stars ulang va reytingda ko'tariling",
unlock:"Natijani ochish",bonusPay:"Bonus Stars bilan",yours:"IQ darajangiz",premium:"Premium",days:"kun",
perks:"Cheksiz test va IQ natijasi Stars to'lamasdan",until:"Premium muddati",
trainSub:"Bepul mashqlar. To'g'ri javob: +3 XP",logic:"Mantiq",numbers:"Raqamlar",shapes:"Shakllar",memory:"Xotira",
right:"To'g'ri! +3 XP",wrong:"Noto'g'ri",done:"Mashq tugadi!",back:"Ortga",lvl:"Lvl",streak:"Kunlik seriya",
best:"Eng yaxshi 30 natija",empty:"Hozircha bo'sh",search:"Ism, @username yoki ID",compare:"Solishtirish",you:"Siz",tests:"Testlar",
name:"Profil ismi",country:"Davlat",lang:"Til",save:"Saqlash",saved:"Saqlandi",invite:"Do'stlarni taklif qilish",
inviteSub:"3 ta do'st qo'shsangiz, o'z turniringizni ochasiz",invited:"Takliflar",bonus:"Bonus Stars",
prize:"Sovrin",entry:"Qatnashish",gratis:"bepul",join:"Qatnashish",play:"Boshlash / davom etish",played:"Natijam",ended:"Tugagan",points:"ball",
ttitle:"Turnir nomi",hours:"Davomiyligi (soat)",price:"Qatnashish narxi (Stars, 0 = bepul)",create:"Turnir ochish",finish:"Yakunlash",cancel:"Bekor qilish",sure:"Aniqmi?",
stats:{users:"Foydalanuvchi",new_today:"Bugun yangi",premium:"Premium",tests:"IQ test",trainings:"Mashq",invited:"Taklif bilan",sales:"Sotuv",stars:"Stars",tournaments:"Turnir"},
err:{need_invites:"Avval 3 ta do'st qo'shing",tour_exists:"Sizda faol turnir bor",daily_limit:"Bugungi bepul test ishlatildi. Ertaga qayting yoki Premium oling.",closed:"Turnir yopilgan",unavailable:"Xizmat mavjud emas",no_bonus:"Bonus Stars yetarli emas",auth:"Botni Telegram ichida qayta oching",server:"Xatolik. Qayta urinib ko'ring"},
mot:["Zo'r boshlanish! Davom eting 💪","Miyangiz qizib oldi 🔥","Yarmi ortda! Siz uddalaysiz 🚀","Qiyin qismiga keldingiz — diqqat! 🧠","Oxirgi 5 ta. Bor kuchingiz bilan! 🏁"]},
ru:{home:"Тест",train:"Тренер",rate:"Рейтинг",tour:"Турнир",prof:"Профиль",admin:"Админ",
title:"Узнайте уровень интеллекта",sub:"30 вопросов · от простых к сложным · 30 минут",start:"Начать IQ-тест",
free:"Всё бесплатно и без лимитов.",note:"Балл — приблизительная оценка, не медицинское заключение.",
ready:"Ваш результат готов!",high:"У вас высокий уровень IQ!",unlockHint:"Откройте за Stars и поднимайтесь в рейтинге",
unlock:"Открыть результат",bonusPay:"Бонусными Stars",yours:"Ваш IQ",premium:"Premium",days:"дней",
perks:"Тесты без лимита и IQ без оплаты Stars",until:"Premium до",
trainSub:"Бесплатные упражнения. Верный ответ: +3 XP",logic:"Логика",numbers:"Числа",shapes:"Фигуры",memory:"Память",
right:"Верно! +3 XP",wrong:"Неверно",done:"Тренировка окончена!",back:"Назад",lvl:"Ур.",streak:"Серия дней",
best:"Топ-30 результатов",empty:"Пока пусто",search:"Имя, @username или ID",compare:"Сравнение",you:"Вы",tests:"Тесты",
name:"Имя профиля",country:"Страна",lang:"Язык",save:"Сохранить",saved:"Сохранено",invite:"Пригласить друзей",
inviteSub:"Пригласите 3 друзей и откройте свой турнир",invited:"Приглашено",bonus:"Бонусные Stars",
prize:"Приз",entry:"Участие",gratis:"бесплатно",join:"Участвовать",play:"Начать / продолжить",played:"Мой результат",ended:"Завершён",points:"баллов",
ttitle:"Название турнира",hours:"Длительность (часы)",price:"Цена участия (Stars, 0 = бесплатно)",create:"Открыть турнир",finish:"Завершить",cancel:"Отменить",sure:"Точно?",
stats:{users:"Пользователи",new_today:"Новые сегодня",premium:"Premium",tests:"IQ-тесты",trainings:"Тренировки",invited:"По приглашению",sales:"Продажи",stars:"Stars",tournaments:"Турниры"},
err:{need_invites:"Сначала пригласите 3 друзей",tour_exists:"У вас уже есть активный турнир",daily_limit:"Бесплатный тест на сегодня использован. Вернитесь завтра или возьмите Premium.",closed:"Турнир закрыт",unavailable:"Услуга недоступна",no_bonus:"Не хватает бонусных Stars",auth:"Откройте бота заново в Telegram",server:"Ошибка. Попробуйте ещё раз"},
mot:["Отличный старт! Дальше 💪","Мозг разогрелся 🔥","Половина позади! Вы справитесь 🚀","Начинается сложное — внимание! 🧠","Последние 5. Все силы! 🏁"]},
en:{home:"Test",train:"Trainer",rate:"Ranking",tour:"Tournament",prof:"Profile",admin:"Admin",
title:"Discover your IQ level",sub:"30 questions · easy to hard · 30 minutes",start:"Start IQ test",
free:"Everything is free, no limits.",note:"The score is a practice estimate, not a medical assessment.",
ready:"Your result is ready!",high:"Your IQ level is high!",unlockHint:"Unlock it with Stars and climb the ranking",
unlock:"Unlock result",bonusPay:"Use bonus Stars",yours:"Your IQ",premium:"Premium",days:"days",
perks:"Unlimited tests and IQ results without paying Stars",until:"Premium until",
trainSub:"Free exercises. Correct answer: +3 XP",logic:"Logic",numbers:"Numbers",shapes:"Shapes",memory:"Memory",
right:"Correct! +3 XP",wrong:"Wrong",done:"Training complete!",back:"Back",lvl:"Lvl",streak:"Day streak",
best:"Top 30 results",empty:"Nothing yet",search:"Name, @username or ID",compare:"Comparison",you:"You",tests:"Tests",
name:"Profile name",country:"Country",lang:"Language",save:"Save",saved:"Saved",invite:"Invite friends",
inviteSub:"Invite 3 friends to open your own tournament",invited:"Invites",bonus:"Bonus Stars",
prize:"Prize",entry:"Entry",gratis:"free",join:"Join",play:"Start / continue",played:"My result",ended:"Ended",points:"points",
ttitle:"Tournament title",hours:"Duration (hours)",price:"Entry price (Stars, 0 = free)",create:"Create tournament",finish:"Finish",cancel:"Cancel",sure:"Are you sure?",
stats:{users:"Users",new_today:"New today",premium:"Premium",tests:"IQ tests",trainings:"Trainings",invited:"Invited",sales:"Sales",stars:"Stars",tournaments:"Tournaments"},
err:{need_invites:"Invite 3 friends first",tour_exists:"You already have an active tournament",daily_limit:"Today's free test is used. Come back tomorrow or get Premium.",closed:"Tournament is closed",unavailable:"Item unavailable",no_bonus:"Not enough bonus Stars",auth:"Reopen the bot inside Telegram",server:"Something went wrong. Try again"},
mot:["Great start! Keep going 💪","Your brain is warmed up 🔥","Halfway there! You've got this 🚀","The hard part begins — focus! 🧠","Last 5. Give it all! 🏁"]}};

const COUNTRIES = "UZ KZ KG TJ TM RU UA BY AZ GE AM TR AE SA IN PK CN KR JP US GB DE FR IT ES PL CA BR EG ID".split(" ");
let M = null, T = I.uz, tab = "home", timer = null, busy = false;
const app = document.getElementById("app"), nav = document.getElementById("nav"), overlay = document.getElementById("overlay");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const flag = (c) => String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0)));
const $ = (s) => app.querySelector(s);

async function call(action, data = {}) {
  let r;
  try {
    const res = await fetch(window.API_URL, { method: "POST", headers: { "Content-Type": "application/json", "x-init-data": tga?.initData || "" }, body: JSON.stringify({ action, ...data }) });
    r = await res.json();
  } catch { r = { error: "server" }; }
  if (r.error) { toast(G?.err[r.error] || T.err[r.error] || T.err.server); return null; }
  return r;
}

function toast(text, ms = 1900, party = false) {
  overlay.className = "";
  overlay.innerHTML = `<div>${esc(text)}</div>`;
  if (party) for (let n = 0; n < 36; n++) {
    const d = document.createElement("i"), a = Math.random() * 6.28, far = 80 + Math.random() * 180;
    d.style.setProperty("--x", Math.cos(a) * far + "px"); d.style.setProperty("--y", Math.sin(a) * far + "px");
    overlay.append(d);
  }
  overlay.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (overlay.hidden = true), ms);
}
overlay.onclick = () => (overlay.hidden = true);

// Har bir tugma: data-a="amal", data-v="qiymat"
function show(html, keepNav = true) {
  clearInterval(timer); stopGame();
  app.innerHTML = html;
  nav.style.display = keepNav ? "flex" : "none";
  window.scrollTo(0, 0);
}

function drawNav() {
  const tabs = [["home", "🏠", T.homeTab], ["game", "♟", T.gameTab], ["tour", "🏆", T.tour], ["rate", "📊", T.rate], ["prof", "👤", T.prof], ...(M.admin ? [["admin", "⚙️", T.admin]] : [])];
  nav.innerHTML = tabs.map(([k, i, l]) => `<button data-a="tab" data-v="${k}" class="${k === tab ? "on" : ""}"><span>${i}</span>${l}</button>`).join("");
}

async function refresh() {
  const me = await call("me");
  if (me) { M = me; T = I[M.lang]; G = X[M.lang]; document.documentElement.lang = M.lang; drawNav(); }
  return me;
}

function countUp(el, to) {
  const from = performance.now();
  const step = (now) => { const k = Math.min(1, (now - from) / 1200); el.textContent = Math.round(70 + (to - 70) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

// ---------------- Yangi matnlar ----------------
const L3 = (uz, ru, en) => ({ uz, ru, en });
const WORDS = {
  homeTab: L3("Bosh", "Главная", "Home"), gameTab: L3("Shashka", "Шашки", "Checkers"),
  iqTest: L3("IQ test", "IQ-тест", "IQ test"), trainer: L3("Trener", "Тренер", "Trainer"), checkers: L3("Shashka", "Шашки", "Checkers"),
  quick: L3("Tezkor o'yin", "Быстрая игра", "Quick match"), quickSub: L3("har yurishga 20 soniya", "20 секунд на ход", "20 seconds a move"),
  normal: L3("Oddiy o'yin", "Обычная игра", "Normal game"), normalSub: L3("har kimga 3 daqiqa", "по 3 минуты", "3 minutes each"),
  friend: L3("Do'st bilan", "С другом", "With a friend"), friendSub: L3("havola yuborasiz", "по ссылке", "send a link"),
  bot: L3("Kompyuterga qarshi", "Против компьютера", "Against computer"), botSub: L3("ELO o'zgarmaydi", "без ELO", "no ELO change"),
  tours: L3("Turnirlar", "Турниры", "Tournaments"), daily: L3("Kunlik bonus", "Ежедневный бонус", "Daily bonus"),
  dailyDone: L3("Olindi, ertaga qayting", "Получен, приходите завтра", "Claimed, come back tomorrow"), dailyGet: L3("Olish", "Забрать", "Claim"),
  shop: L3("Do'kon", "Магазин", "Shop"), gems: L3("Olmos", "Алмазы", "Diamonds"), tasks: L3("Vazifalar", "Задания", "Tasks"),
  ask: L3("Admindan olmos so'rash", "Попросить алмазы у админа", "Ask admin for diamonds"), amount: L3("Nechta (1–500)", "Сколько (1–500)", "How many (1–500)"),
  send: L3("Yuborish", "Отправить", "Send"), sent: L3("Yuborildi", "Отправлено", "Sent"),
  notSold: L3("Olmos sotilmaydi va pulga almashtirilmaydi.", "Алмазы не продаются и не обмениваются на деньги.", "Diamonds are not sold or exchanged for money."),
  join: L3("Kanalga a'zo bo'ling", "Подпишитесь на канал", "Join the channel"), get: L3("olmos oling", "получите алмазы", "get diamonds"),
  open: L3("Kanalni ochish", "Открыть канал", "Open channel"), check: L3("Tekshirish", "Проверить", "Check"),
  your: L3("Sizning yurishingiz", "Ваш ход", "Your move"), their: L3("Raqib yurmoqda…", "Ход соперника…", "Opponent's move…"),
  waiting: L3("Raqib qidirilmoqda…", "Ищем соперника…", "Looking for an opponent…"), noOne: L3("Hozircha raqib yo'q", "Соперника пока нет", "No opponent yet"),
  shareGame: L3("Do'stga havola yuborish", "Отправить ссылку другу", "Send the link"), cancel: L3("Bekor qilish", "Отмена", "Cancel"),
  chat: L3("Chat", "Чат", "Chat"), resign: L3("Taslim", "Сдаться", "Resign"), draw: L3("Durang", "Ничья", "Draw"), menu: L3("Menyu", "Меню", "Menu"),
  drawAsk: L3("Raqib durang taklif qildi. Qabul qilish uchun Durang bosing", "Соперник предлагает ничью. Нажмите «Ничья»", "Opponent offers a draw. Tap Draw"),
  win: L3("G'alaba!", "Победа!", "You won!"), lose: L3("Mag'lubiyat", "Поражение", "You lost"), tie: L3("Durang", "Ничья", "Draw"),
  again: L3("Yana o'ynash", "Ещё раз", "Play again"), computer: L3("Kompyuter", "Компьютер", "Computer"),
  w: L3("G'alaba", "Победы", "Wins"), l: L3("Mag'lub", "Поражения", "Losses"), d: L3("Durang", "Ничьи", "Draws"), games: L3("Jami o'yin", "Всего игр", "Games"),
  freeze: L3("Seriyani saqlash", "Заморозка серии", "Streak freeze"), vip: L3("Premium profil (7 kun)", "Premium-профиль (7 дней)", "Premium profile (7 days)"),
  ticker: L3("Lentada ismim (1 kun)", "Моё имя в ленте (1 день)", "My name in ticker (1 day)"), phrases: L3("Qo'shimcha tezkor gaplar", "Доп. фразы в чате", "Extra chat phrases"),
  skins: L3("Shashka donalari", "Фишки", "Pieces"), boards: L3("Doskalar", "Доски", "Boards"), anims: L3("G'alaba animatsiyasi", "Анимация победы", "Victory animation"),
  frames: L3("Ramka va unvon", "Рамка и звание", "Frame and title"), other: L3("Boshqa", "Другое", "Other"),
  buy: L3("Olish", "Купить", "Buy"), use: L3("Tanlash", "Выбрать", "Use"), used: L3("Tanlangan ✓", "Выбрано ✓", "Selected ✓"), gift: L3("Sovg'a", "Подарить", "Gift"),
  giftTo: L3("Kimga? @username yoki ID", "Кому? @username или ID", "To whom? @username or ID"),
  iqKind: L3("IQ turniri", "IQ-турнир", "IQ tournament"), chKind: L3("Shashka turniri", "Турнир по шашкам", "Checkers tournament"),
  prizeD: L3("Sovrin 💎 (o'zingizdan yechiladi)", "Приз 💎 (спишется с вас)", "Prize 💎 (taken from you)"),
  fee: L3("Ochish: 3 do'st qo'shgan bo'lsangiz bepul, aks holda 50 💎", "Открытие: бесплатно после 3 друзей, иначе 50 💎", "Opening: free with 3 friends, otherwise 50 💎"),
  arena: L3("G'alaba 2 ball, durang 1 ball. Kamida 10 yurishli o'yin hisoblanadi.", "Победа 2, ничья 1. Считаются игры от 10 ходов.", "Win 2, draw 1. Games of 10+ moves count."),
  byIq: L3("IQ reytingi", "Рейтинг IQ", "IQ ranking"), byElo: L3("Shashka ELO", "Шашки ELO", "Checkers ELO"),
  requests: L3("Olmos so'rovlari", "Запросы алмазов", "Diamond requests"), newTask: L3("Reklama vazifasi", "Рекламное задание", "Ad task"),
  channel: L3("@kanal (bot admin bo'lsin)", "@канал (бот должен быть админом)", "@channel (bot must be admin)"),
  reward: L3("Mukofot 💎", "Награда 💎", "Reward 💎"), cap: L3("Nechta odamga", "Сколько людей", "How many people"), stop: L3("To'xtatish", "Остановить", "Stop"),
  master: L3("Shashka ustasi", "Мастер шашек", "Checkers master"),
};
const ERR = {
  no_diamonds: L3("Olmos yetarli emas", "Недостаточно алмазов", "Not enough diamonds"), owned: L3("Bu allaqachon olingan", "Уже есть", "Already owned"),
  bonus_done: L3("Bugungi bonus olingan", "Бонус уже получен", "Already claimed"), asked: L3("Bugun so'rov yuborgansiz", "Сегодня запрос уже был", "Already asked today"),
  not_member: L3("Avval kanalga a'zo bo'ling", "Сначала подпишитесь", "Join the channel first"), bot_not_admin: L3("Botni kanalga admin qiling", "Сделайте бота админом канала", "Make the bot a channel admin"),
  not_found: L3("Topilmadi", "Не найдено", "Not found"), bad_move: L3("Bunday yurib bo'lmaydi", "Так ходить нельзя", "Illegal move"), bad: L3("Ma'lumot noto'g'ri", "Неверные данные", "Invalid input"),
};
const X = {};
for (const l of ["uz", "ru", "en"]) {
  X[l] = { err: Object.fromEntries(Object.entries(ERR).map(([k, v]) => [k, v[l]])) };
  for (const [k, v] of Object.entries(WORDS)) { X[l][k] = v[l]; if (k === "homeTab" || k === "gameTab") I[l][k] = v[l]; }
}
let G = X.uz;
const PHRASES = {
  uz: ["Salom 👋", "Sizning yurishingiz ⏳", "Zo'r yurish! 🔥", "Voy, adashdim 😅", "Omad! 🍀", "Yaxshi o'yin 🤝", "Yana o'ynaymizmi?", "Tezroq! 🚀", "Hmm… 🤔", "Qoyil! 👏", "Hali ko'ramiz 😏", "Rahmat 🙏"],
  ru: ["Привет 👋", "Ваш ход ⏳", "Отличный ход! 🔥", "Ой, ошибся 😅", "Удачи! 🍀", "Хорошая игра 🤝", "Ещё раз?", "Быстрее! 🚀", "Хмм… 🤔", "Браво! 👏", "Посмотрим 😏", "Спасибо 🙏"],
  en: ["Hi 👋", "Your move ⏳", "Great move! 🔥", "Oops 😅", "Good luck! 🍀", "Good game 🤝", "Again?", "Faster! 🚀", "Hmm… 🤔", "Bravo! 👏", "We'll see 😏", "Thanks 🙏"],
};

// ---------------- Dona rasmlari ----------------
const K = 'stroke="#20222a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
const dot = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#20222a"/>`;
const shield = (c, inner) => `<path d="M55 8l38 12v30c0 28-20 46-38 54-18-8-38-26-38-54V20z" fill="${c}" ${K}/>${inner}`;
const BOLT = '<path d="M62 14L30 62h20l-6 34 36-52H58z" fill="#ffd23f" ' + K + '/>';
const LION = `<circle cx="55" cy="55" r="38" fill="#c96a12" ${K}/><circle cx="55" cy="58" r="25" fill="#ffca5c" ${K}/>${dot(45, 52, 4)}${dot(65, 52, 4)}<path d="M49 63h12l-6 7zM55 70q-6 9-13 3M55 70q6 9 13 3" fill="#20222a" ${K}/>`;
const EAGLE = `<path d="M55 30C40 18 22 22 8 34l18 2-14 12 20-2-10 14 26-10 7 30 7-30 26 10-10-14 20 2-14-12 18-2C88 22 70 18 55 30z" fill="#7a4a21" ${K}/><circle cx="55" cy="30" r="13" fill="#fff" ${K}/>${dot(51, 28, 3)}<path d="M58 33l12 4-10 6z" fill="#ffb020"/>`;
const ART = {
  kulgi: ["#ffe57a", "#f2a100", `<path d="M30 42q8-10 16 0M64 42q8-10 16 0" fill="none" ${K}/><path d="M28 58h54q-4 30-27 30T28 58z" fill="#6b1220" ${K}/><path d="M42 80q13-10 26 0q-13 10-26 0" fill="#ff6b81"/><path d="M14 56q-10 14 0 18t0-18M96 56q10 14 0 18t0-18" fill="#55c8ff"/>`],
  zor: ["#8ff0c0", "#0f9d67", `<path d="M20 38h70M26 38h24l-4 18H30zM60 38h24l-4 18H64z" fill="#14161d" ${K}/><path d="M34 70q24 18 44-4" fill="none" ${K}/>`],
  jahl: ["#ff9a7a", "#d22b2b", `<path d="M28 34l20 12M82 34l-20 12" ${K}/>${dot(40, 52)}${dot(70, 52)}<path d="M36 80q19-16 38 0" fill="none" ${K}/>`],
  shoh: ["#d8b4ff", "#6d2fd0", `<path d="M22 72l-4-42 22 18 15-28 15 28 22-18-4 42z" fill="#ffd23f" ${K}/><path d="M24 82h62" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/><circle cx="55" cy="58" r="6" fill="#ff4d6d"/>`],
  olov: ["#4a5068", "#12141c", '<path d="M56 12c6 22 30 28 26 56-3 20-18 28-28 28S24 86 26 64c1-14 10-20 14-30 6 8 6 12 8 16 8-10 10-22 8-38z" fill="#ff7a18"/><path d="M55 50c4 12 16 16 13 30-2 9-8 13-14 13s-14-6-13-17c1-10 11-14 14-26z" fill="#ffd23f"/>'],
  robot: ["#cfe9ff", "#4f86b8", `<path d="M55 14v14" ${K}/><circle cx="55" cy="14" r="6" fill="#ff4d6d"/><rect x="24" y="30" width="62" height="54" rx="12" fill="#e9eef5" ${K}/><circle cx="42" cy="50" r="8" fill="#2ee6a6" ${K}/><circle cx="68" cy="50" r="8" fill="#2ee6a6" ${K}/><path d="M38 70h34M46 65v10M55 65v10M64 65v10" ${K}/>`],
  koz: ["#ffc2dc", "#e2518f", `${dot(38, 46, 7)}<path d="M62 46q9-9 18 0M32 66q23 24 46 0" fill="none" ${K}/><path d="M58 74q4 20 16 12q6-8-2-16" fill="#ff5570" ${K}/>`],
  arvoh: ["#8b93b5", "#323852", `<path d="M26 90V50c0-42 58-42 58 0v40l-10-9-10 9-9-9-10 9-9-9z" fill="#fff" ${K}/>${dot(44, 48, 7)}${dot(66, 48, 7)}<ellipse cx="55" cy="68" rx="7" ry="9" fill="#20222a"/>`],
  n67: ["#7df3ff", "#2453d6", '<text x="55" y="75" font-size="56" font-weight="900" text-anchor="middle" fill="#fff" stroke="#111" stroke-width="3" font-family="system-ui,sans-serif">67</text>'],
  sher: ["#ffe2a8", "#d98a1f", LION],
  bori: ["#c9d2e0", "#5d6b85", `<path d="M18 16l24 18h26l24-18-4 46-33 36-33-36z" fill="#8d97ab" ${K}/><path d="M36 62l19 34 19-34-19-12z" fill="#eef1f6"/><path d="M34 52l14 6M76 52l-14 6" ${K}/>${dot(55, 82, 6)}`],
  burgut: ["#bfe3ff", "#2f7cc0", EAGLE],
  koptok: ["#9be38a", "#2b8a3e", `<circle cx="55" cy="55" r="38" fill="#fff" ${K}/><path d="M55 40l15 11-6 18H46l-6-18zM55 40V18M70 51l21-7M64 69l13 18M46 69L33 87M40 51l-21-7" fill="#20222a" ${K}/>`],
  yurak: ["#ffd0d6", "#e0435f", `<path d="M55 90C10 62 14 24 36 24c12 0 17 10 19 14 2-4 7-14 19-14 22 0 26 38-19 66z" fill="#ff2d55" ${K}/>`],
  chaqmoq: ["#6b73ff", "#23246b", BOLT],
  g_sher: ["#3a3f4d", "#0d0f14", shield("#15171d", `<g transform="translate(22 18) scale(.6)">${LION}</g>`)],
  g_burgut: ["#e8ecf3", "#8a93a5", shield("#c9d1df", `<g transform="translate(16 18) scale(.7)">${EAGLE}</g>`)],
  g_chaqmoq: ["#ff8a8a", "#8f1f3a", shield("#1f6f5c", `<g transform="translate(20 18) scale(.64)">${BOLT}</g>`)],
};
const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>${[["p1", "#ffffff", "#a9b0bd"], ["p2", "#6a707d", "#08090b"], ...Object.entries(ART).map(([k, [a, b]]) => [k, a, b])]
  .map(([id, a, b]) => `<radialGradient id="c_${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join("")}</defs></svg>`;
document.body.insertAdjacentHTML("afterbegin", `<div id="ticker"><div></div></div>${DEFS}`);

// Halqa rangi tomonni bildiradi: oq — 1, qora — 2.
function piece(side, skin, king, cls = "") {
  const a = ART[skin];
  return `<svg class="pc ${cls}" viewBox="0 0 110 114"><circle cx="55" cy="60" r="52" fill="#0007"/><circle cx="55" cy="55" r="51" fill="url(#c_${a ? skin : "p" + side})" stroke="${side === 1 ? "#fff" : "#000"}" stroke-width="7"/>
    ${a ? `<g transform="translate(15 15) scale(.73)">${a[2]}</g>` : `<circle cx="55" cy="55" r="30" fill="none" stroke="${side === 1 ? "#8d949e" : "#aab"}" stroke-width="4"/>`}
    ${king ? '<path d="M70 26l-2-22 11 10 9-14 9 14 11-10-2 22z" transform="translate(-6 2)" fill="#ffd23f" stroke="#20222a" stroke-width="3"/>' : ""}</svg>`;
}

const SKIN_NAMES = { kulgi: "Kulgi", zor: "Zo'r", jahl: "Jahl", shoh: "Shoh", olov: "Olov", robot: "Robot", koz: "Ko'z qisish", arvoh: "Arvoh", n67: "67", sher: "Sher", bori: "Bo'ri", burgut: "Burgut", koptok: "To'p", yurak: "Yurak", chaqmoq: "Chaqmoq", g_sher: "Qora Sherlar", g_burgut: "Kumush Burgutlar", g_chaqmoq: "Yashin FK" };
const itemName = (id) => SKIN_NAMES[id] || { b_wood: "🪵 Wood", b_ice: "🧊 Ice", b_neon: "🌈 Neon", a_salyut: "🎆 Salyut", a_olov: "🔥 Olov", f_silver: "🥈 Silver", f_gold: "🥇 Gold", f_fire: "🔥 Fire", t_usta: "🏅 " + G.master }[id] || G[id];
const nick = (u) => `<span class="nick ${u.frame || ""}">${u.vip ? "👑 " : ""}${esc(u.name)}</span>${u.title === "t_usta" ? ` <small>🏅 ${G.master}</small>` : ""}`;

// ---------------- Yuguruvchi lenta ----------------
async function loadTicker() {
  let r;
  try { r = await (await fetch(window.API_URL, { method: "POST", headers: { "Content-Type": "application/json", "x-init-data": tga?.initData || "" }, body: '{"action":"ticker"}' })).json(); } catch { return; }
  if (r.error) return;
  const medal = ["🥇", "🥈", "🥉"];
  const parts = [...r.ads.map((u) => `📣 ${esc(u.name)}`), ...r.elo.map((u, i) => `${medal[i]} ${esc(u.name)} ${u.v} ELO <em>▲</em>`),
    ...r.iq.map((u, i) => `${medal[i]} ${esc(u.name)} IQ ${u.v}`), ...r.gems.map((u, i) => `${medal[i]} ${esc(u.name)} ${u.v} 💎`)];
  const line = (parts.length ? parts : ["JARVIS IQ"]).map((p) => `<span>${p}</span>`).join("");
  document.querySelector("#ticker div").innerHTML = line.repeat(parts.length < 4 ? 6 : 2);
}

// ---------------- Sahifalar ----------------
const tile = (action, value, icon, title, sub = "") => `<button class="tile" data-a="${action}" data-v="${value}"><i>${icon}</i><b>${title}</b><small>${sub}</small></button>`;
const chips = () => `<div class="row chips"><button data-a="tab" data-v="prof">👤 ${esc(M.name.slice(0, 14))} · ${M.elo}</button><button data-a="page" data-v="gems">💎 ${M.diamonds} ＋</button></div>`;
const backBtn = (to = "home") => `<button data-a="tab" data-v="${to}">← ${T.back}</button>`;

function resultCard(res) {
  if (!res?.unlocked) return "";
  return `<div class="card center"><p>${T.yours}</p><div class="big" data-iq="${res.iq}">${res.iq}</div></div>`;
}

const pages = {
  home() {
    show(`${chips()}<h1>JARVIS IQ</h1><div class="menu">
      ${tile("iq", "", "🧠", G.iqTest, T.sub)}${tile("tab", "train", "🎯", G.trainer, T.trainSub)}
      ${tile("tab", "game", "♟", G.checkers, `ELO ${M.elo}`)}${tile("start", "quick", "⚡", G.quick, G.quickSub)}
      ${tile("tab", "tour", "🏆", G.tours)}${tile("daily", "", "🎁", G.daily, M.bonusReady ? G.dailyGet : G.dailyDone)}
      ${tile("page", "shop", "🛍", G.shop)}${tile("page", "gems", "💎", G.gems, `${M.diamonds} · ${G.tasks}`)}${tile("world", "", "🏰", "JARVIS WORLD", "Shahar · klan · liga")}</div>
      ${resultCard(M.last)}<p class="center mute">${T.note}</p>`);
    const n = $("[data-iq]"); if (n) countUp(n, +n.dataset.iq);
  },
  train() {
    const base = 50 * (M.level - 1) ** 2, next = 50 * M.level ** 2;
    show(`<div class="card center"><h2>${T.lvl} ${M.level}</h2><div class="bar"><i style="width:${(100 * (M.xp - base)) / (next - base)}%"></i></div>
      <p class="mute">${M.xp} / ${next} XP · 🔥 ${T.streak}: ${M.streak}</p></div>
      <div class="card"><h2>${T.train}</h2><p class="mute">${T.trainSub}</p><div class="grid">
      ${[["logic", "🧩"], ["numbers", "🔢"], ["shapes", "🔷"], ["memory", "👁"]].map(([m, i]) => `<button data-a="mode" data-v="${m}">${i} ${T[m]}</button>`).join("")}</div></div>${backBtn()}`);
  },
  game() {
    show(`${chips()}<h1>${G.checkers}</h1><div class="menu">
      ${tile("start", "quick", "⚡", G.quick, G.quickSub)}${tile("start", "normal", "⏱", G.normal, G.normalSub)}
      ${tile("start", "friend", "🤝", G.friend, G.friendSub)}${tile("start", "bot", "🤖", G.bot, G.botSub)}</div>
      <div class="card">${stats()}</div>`);
  },
  async gems() {
    const r = await call("tasks"); if (!r) return;
    show(`<div class="card center"><div class="big">💎 ${M.diamonds}</div><p class="mute">${G.notSold}</p></div>
      ${r.rows.map((t) => `<div class="card center"><h2>${G.join}</h2><p>${esc(t.chat)} · <b>+${t.reward} 💎</b></p>
        <div class="grid"><button data-a="channel" data-v="${esc(t.chat)}">${G.open}</button><button class="primary" data-a="claim" data-v="${t.id}">${G.check}</button></div></div>`).join("")}
      <div class="card"><h2>🙋 ${G.ask}</h2><input id="amt" type="number" min="1" max="500" placeholder="${G.amount}"><button data-a="ask">${G.send}</button></div>${backBtn()}`);
  },
  shop() {
    const have = new Set(M.items), slots = { skin: M.skin, board: M.board, anim: M.anim, frame: M.frame, title: M.title };
    const card = (id) => {
      const { type, price } = M.shop[id];
      const art = type === "skin" ? piece(1, id, false) : "";
      let btn;
      if (type === "once") btn = `<button data-a="shopBuy" data-v="${id}">${price} 💎</button>`;
      else if (!have.has(id)) btn = `<button data-a="shopBuy" data-v="${id}">${price} 💎</button>`;
      else if (type === "extra") btn = `<button disabled>✓</button>`;
      else btn = `<button class="${slots[type] === id ? "primary" : ""}" data-a="equip" data-v="${type}:${slots[type] === id ? "" : id}">${slots[type] === id ? G.used : G.use}</button>`;
      return `<div class="item">${art}<b>${itemName(id)}</b>${btn}${type === "skin" ? `<button class="small" data-a="gift" data-v="${id}">🎁 ${G.gift}</button>` : ""}</div>`;
    };
    const group = (title, types) => `<div class="card"><h2>${title}</h2><div class="grid">${Object.keys(M.shop).filter((id) => types.includes(M.shop[id].type)).map(card).join("")}</div></div>`;
    show(`${chips()}${group(G.skins, ["skin"])}${group(G.boards, ["board"])}${group(G.anims, ["anim"])}${group(G.frames, ["frame", "title"])}${group(G.other, ["once", "extra"])}${backBtn()}`);
  },
  async rate(kind = "iq") {
    const r = await call(kind === "elo" ? "eloRating" : "rating"); if (!r || tab !== "rate") return;
    show(`<div class="grid"><button class="${kind === "iq" ? "primary" : ""}" data-a="rateBy" data-v="iq">${G.byIq}</button><button class="${kind === "elo" ? "primary" : ""}" data-a="rateBy" data-v="elo">${G.byElo}</button></div>
      <div class="card"><input id="q" placeholder="${T.search}" maxlength="64"><button data-a="search">🔍</button><div id="found"></div></div>
      <div class="card"><h2>🏆 ${T.best}</h2>${rows(r.rows, (u) => (kind === "elo" ? u.elo : u.iq))}</div>`);
  },
  async tour() {
    const r = await call("tournaments"); if (!r || tab !== "tour") return;
    const mk = `<div class="card"><h2>➕ ${T.create}</h2><p class="mute">${G.fee}</p><input id="mt" placeholder="${T.ttitle}" maxlength="60">
      <select id="mk"><option value="checkers">${G.chKind}</option><option value="iq">${G.iqKind}</option></select>
      <input id="mh" type="number" placeholder="${T.hours}" min="1" max="${M.admin ? 720 : 72}"><input id="mp" type="number" placeholder="${G.prizeD}" min="0"><button class="primary" data-a="tourOpen">${T.create}</button></div>`;
    const list = r.rows.map((t) => `<div class="card"><h2>${t.kind === "checkers" ? "♟" : "🧠"} ${esc(t.title)}</h2><p>🎁 ${T.prize}: ${t.prize} 💎</p>
      <p class="mute">⏳ ${t.open ? new Date(t.endsAt).toLocaleString() : T.ended}</p>
      ${t.kind === "checkers" ? `<p class="mute">${G.arena}</p>${t.open ? `<button class="primary" data-a="tourGame" data-v="${t.id}">♟ ${T.join}</button>` : ""}`
        : t.played ? `<button data-a="tourPlay" data-v="${t.id}">${T.played}</button>` : t.open ? `<button class="primary" data-a="tourPlay" data-v="${t.id}">${T.play}</button>` : ""}
      ${rows(t.board, (u) => `${u.score} ${T.points}`)}
      ${M.admin && t.active ? `<div class="grid"><button data-a="tourFinish" data-v="${t.id}">${T.finish}</button><button data-a="tourCancel" data-v="${t.id}">${T.cancel}</button></div>` : ""}</div>`).join("");
    show(chips() + (list || `<div class="card center">${T.empty}</div>`) + mk);
  },
  prof() {
    const names = new Intl.DisplayNames([M.lang, "en"], { type: "region" });
    show(`<div class="card center"><h2>${flag(M.country)} ${nick(M)}</h2>${stats()}<p class="mute">ID: ${M.id}</p></div>
      <div class="card"><label>${T.name}<input id="name" value="${esc(M.name)}" maxlength="64"></label>
      <label>${T.country}<select id="country">${COUNTRIES.map((c) => `<option value="${c}" ${c === M.country ? "selected" : ""}>${flag(c)} ${names.of(c)}</option>`).join("")}</select></label>
      <label>${T.lang}<select id="lang">${[["uz", "O'zbek"], ["ru", "Русский"], ["en", "English"]].map(([k, v]) => `<option value="${k}" ${k === M.lang ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <button class="primary" data-a="save">${T.save}</button></div>
      <div class="card"><h2>🎁 ${T.invite}</h2><p class="mute">${T.inviteSub}</p><p>${T.invited}: ${M.invites}</p><button data-a="share">${T.invite}</button></div>`);
  },
  async admin() {
    const s = await call("stats"), l = s && await call("adminLists"); if (!l || tab !== "admin") return;
    show(`<div class="card"><div class="grid">${Object.entries(T.stats).filter(([k]) => !["premium", "sales", "stars"].includes(k)).map(([k, v]) => `<div class="stat"><b>${s[k]}</b>${v}</div>`).join("")}</div></div>
      <div class="card"><h2>💎 ${G.requests}</h2>${l.requests.map((r) => `<p>${esc(r.name)} — ${r.amount} 💎</p><div class="grid"><button data-a="decide" data-v="${r.id}:1">✅</button><button data-a="decide" data-v="${r.id}:0">❌</button></div>`).join("") || `<p class="mute">${T.empty}</p>`}</div>
      <div class="card"><h2>📢 ${G.newTask}</h2><input id="ch" placeholder="${G.channel}"><input id="rw" type="number" placeholder="${G.reward}"><input id="cp" type="number" placeholder="${G.cap}"><button class="primary" data-a="taskCreate">${T.create}</button>
        ${l.tasks.map((t) => `<p>${esc(t.chat)} · ${t.reward} 💎 · ${t.done}/${t.cap}</p><button data-a="taskStop" data-v="${t.id}">${G.stop}</button>`).join("")}</div>`);
  },
};

function stats() {
  const list = [["📈", M.elo, "ELO"], ["💎", M.diamonds, G.gems], ["🧠", M.iq ?? "—", "IQ"], ["🏆", M.wins, G.w], ["❌", M.losses, G.l], ["🤝", M.draws, G.d], ["🎮", M.wins + M.losses + M.draws, G.games], ["⭐", M.level, T.lvl], ["🔥", M.bonusStreak, T.streak]];
  return `<div class="stats">${list.map(([i, v, l]) => `<div class="stat"><span>${i}</span><b>${v}</b>${l}</div>`).join("")}</div>`;
}

// ---------------- Shashka o'yini ----------------
let S = null, gameLoop = null, gameClock = null;
function stopGame() { clearTimeout(gameLoop); clearInterval(gameClock); S = null; }

async function openGame(action, data) {
  const g = await call(action, data);
  if (g) enterGame(g);
}

function enterGame(g) {
  show("", false);
  S = { g, sel: [], chat: false, seen: null, ended: false, busy: false, turnKey: "" };
  update(g);
  gameClock = setInterval(drawClocks, 250);
  poll();
}

function poll() {
  const mine = S;
  clearTimeout(gameLoop);
  if (!mine || ["done", "cancelled"].includes(mine.g.status)) return;
  gameLoop = setTimeout(async () => {
    if (S !== mine) return;
    if (!mine.busy) {
      const g = await call("game", { id: mine.g.id });
      if (S !== mine) return;
      if (g && !mine.busy && g.version >= mine.g.version) update(g);
    }
    poll();
  }, 1500);
}

function update(g) {
  if (g.version !== S.g.version) S.sel = [];
  S.g = g; S.at = Date.now();
  const key = `${g.status}:${g.version}`;
  if (key !== S.turnKey && g.status === "play" && g.turn === g.me) tga?.HapticFeedback?.notificationOccurred?.("success");
  S.fresh = key !== S.turnKey; S.turnKey = key;
  drawGame();
  if (g.chat && g.chat.at !== S.seen && g.chat.from !== g.me) { S.seen = g.chat.at; toast(PHRASES[M.lang][g.chat.key], 1500); }
  if (g.status === "done" && !S.ended) { S.ended = true; celebrate(g); }
}

function celebrate(g) {
  const won = g.winner === g.me;
  toast(g.winner === 0 ? G.tie : won ? G.win : G.lose, 2200, won);
  if (won && M.anim) overlay.classList.add(M.anim); else overlay.className = "";
  tga?.HapticFeedback?.notificationOccurred?.(won ? "success" : "error");
}

function plate(side) {
  const g = S.g, p = g.players[side];
  const name = p ? `${flag(p.country)} ${nick(p)}` : g.mode === "bot" ? `🤖 ${G.computer}` : "…";
  const extra = side === g.me && g.preview ? `<em>+${g.preview.win}</em> ${g.preview.draw >= 0 ? "+" : ""}${g.preview.draw} <u>${g.preview.loss}</u>` : "";
  return `<div class="glass plate ${g.status === "play" && g.turn === side ? "active" : ""}"><div>${piece(side, p?.skin, false, "mini")}</div><div><div>${name}</div><small>${p ? p.elo : ""} ${extra}</small></div><b data-clock="${side}"></b></div>`;
}

function drawClocks() {
  if (!S) return;
  const g = S.g;
  for (const el of app.querySelectorAll("[data-clock]")) {
    const side = +el.dataset.clock;
    if (g.mode === "bot" || (g.mode === "quick" && g.turn !== side)) { el.textContent = ""; continue; }
    const ms = Math.max(0, g.clocks[side] - (g.status === "play" && g.turn === side ? Date.now() - S.at : 0));
    const sec = Math.ceil(ms / 1000);
    el.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  }
}

function drawGame() {
  const g = S.g, flip = g.me === 2, sel = S.sel;
  if (g.status === "wait") {
    const long = g.mode !== "friend" && g.waited > 30;
    app.innerHTML = `<div class="card center"><div class="spin">♟</div><h2>${long ? G.noOne : G.waiting}</h2>
      ${g.mode === "friend" ? `<button class="primary" data-a="shareGame">${G.shareGame}</button>` : ""}
      ${long ? `<button class="primary" data-a="start" data-v="bot">🤖 ${G.bot}</button>` : ""}<button data-a="leave">${G.cancel}</button></div>`;
    return;
  }
  const board = g.board.split("");
  const fits = g.legal.filter((m) => sel.every((s, i) => m.path[i] === s));
  if (sel.length > 1) { board[sel[sel.length - 1]] = board[sel[0]]; board[sel[0]] = "."; }
  const targets = new Set(sel.length ? fits.map((m) => m.path[sel.length]) : []);
  const movable = new Set(sel.length ? [] : g.legal.map((m) => m.path[0]));
  let cells = "";
  for (let k = 0; k < 64; k++) {
    const i = flip ? 63 - k : k, r = i >> 3, c = i & 7, p = board[i], side = p.toLowerCase() === "w" ? 1 : 2;
    const cls = ["cell", (r + c) % 2 ? "dark" : "", g.last && (g.last.path[0] === i || g.last.path.at(-1) === i) ? "lastm" : "",
      targets.has(i) ? "target" : "", movable.has(i) ? "can" : "", sel.at(-1) === i ? "sel" : ""].join(" ");
    const moved = S.fresh && g.last?.path.at(-1) === i ? "hop" : "";
    cells += `<button class="${cls}" data-a="cell" data-v="${i}">${p === "." ? "" : piece(side, g.players[side]?.skin, p !== p.toLowerCase(), moved)}
      ${k % 8 === 0 ? `<small class="rank">${8 - r}</small>` : ""}${k >= 56 ? `<small class="file">${"abcdefgh"[c]}</small>` : ""}</button>`;
  }
  const top = flip ? 1 : 2, me = g.me;
  const count = M.items.includes("phrases") ? 12 : 6;
  const status = g.status === "done" ? (g.winner === 0 ? G.tie : g.winner === me ? G.win : G.lose) + (g.delta ? ` (${g.delta > 0 ? "+" : ""}${g.delta} ELO)` : "")
    : g.status === "cancelled" ? G.cancel : g.turn === me ? G.your : G.their;
  app.innerHTML = `${plate(top)}<div class="board ${M.board}">${cells}</div>${plate(me)}
    <div class="glass turn ${g.status === "play" && g.turn === me ? "mine" : ""}">${status}</div>
    ${g.status === "play" && g.drawOffer === 3 - me ? `<p class="center">${G.drawAsk}</p>` : ""}
    ${S.chat ? `<div class="phrases">${PHRASES[M.lang].slice(0, count).map((t, i) => `<button data-a="say" data-v="${i}">${t}</button>`).join("")}</div>` : ""}
    ${g.status === "play" ? `<div class="bar4"><button data-a="chat"><i>💬</i>${G.chat}</button><button data-a="resign"><i>🏳️</i>${G.resign}</button>${g.mode === "bot" ? "" : `<button data-a="drawBtn"><i>🤝</i>${G.draw}</button>`}<button data-a="tab" data-v="game"><i>☰</i>${G.menu}</button></div>`
      : `<button class="primary" data-a="start" data-v="${g.mode === "friend" || g.mode === "tour" ? "normal" : g.mode}">${G.again}</button><button data-a="tab" data-v="game">${G.menu}</button>`}`;
  drawClocks();
}

// Avval o'z donamiz katakka o'tib ko'rinadi, raqib javobi keyinroq chiziladi
function moved(board, path, side) {
  const b = board.split("");
  let p = b[path[0]];
  b[path[0]] = ".";
  for (let i = 1; i < path.length; i++) {
    const from = path[i - 1], to = path[i], dr = Math.sign((to >> 3) - (from >> 3)), dc = Math.sign((to % 8) - (from % 8));
    for (let s = from + dr * 8 + dc; s !== to; s += dr * 8 + dc) b[s] = ".";
    if ((to >> 3) === (side === 1 ? 0 : 7)) p = p.toUpperCase();
  }
  b[path.at(-1)] = p;
  return b.join("");
}

async function playMove(path) {
  const mine = S, old = mine.g, at = Date.now();
  mine.busy = true;
  mine.g = { ...old, board: moved(old.board, path, old.me), turn: 3 - old.me, legal: [], last: { path }, drawOffer: 0, turn_at: at };
  mine.sel = []; mine.at = at; mine.fresh = true; drawGame();
  const g = await call("move", { id: old.id, path, version: old.version });
  if (g && old.mode === "bot") await new Promise((r) => setTimeout(r, Math.max(0, 1100 - (Date.now() - at))));
  mine.busy = false;
  if (S !== mine) return;
  if (g) update(g); else { mine.g = old; drawGame(); }
}

async function sendGame(action, data) {
  const mine = S;
  if (!mine || mine.busy) return;
  mine.busy = true;
  const g = await call(action, { id: mine.g.id, ...data });
  mine.busy = false;
  if (S !== mine) return;
  if (g) update(g); else { mine.sel = []; drawGame(); }
}

function rows(list, value) {
  if (!list.length) return `<p class="mute center">${T.empty}</p>`;
  return list.map((u, i) => `<div class="list" data-a="user" data-v="${u.id}" style="animation-delay:${Math.min(i, 12) * 40}ms">
    <span class="num">${["🥇", "🥈", "🥉"][i] || i + 1}</span><span>${flag(u.country)} ${nick(u)}</span><b>${value(u) ?? "—"}</b></div>`).join("");
}

function play(s) {
  if (s.done) return finished(s);
  const q = s.question;
  show(`<div class="row"><span>${s.pos + 1} / ${s.total}</span><span id="clock" style="margin-left:auto"></span></div>
    <div class="bar"><i style="width:${(100 * s.pos) / s.total}%"></i></div>
    <div class="q">${esc(q.prompt)}</div>${q.text ? `<div class="card q">${esc(q.text)}</div>` : ""}
    <div class="art" id="art">${q.svg || ""}</div>
    <div class="grid opts" id="opts">${q.options.map((o, i) => `<button data-a="pick" data-v="${i}" style="animation-delay:${i * 45}ms">${o.startsWith("<svg") ? o : esc(o)}</button>`).join("")}</div>
    ${s.kind === "train" ? `<button data-a="tab" data-v="train">${T.back}</button>` : ""}`, false);
  play.state = s;
  if (s.flash) { // Xotira: rasm 3 soniya ko'rinadi
    const opts = $("#opts"), art = $("#art");
    opts.style.visibility = "hidden";
    setTimeout(() => { art.innerHTML = ""; opts.style.visibility = ""; }, 3000);
  }
  if (s.secondsLeft != null) {
    const end = Date.now() + s.secondsLeft * 1000, clock = $("#clock");
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (!left) { clearInterval(timer); answer(0); }
    };
    timer = setInterval(tick, 1000); tick();
  }
}

async function answer(choice) {
  const s = play.state;
  if (busy || !s) return;
  busy = true;
  app.querySelectorAll("#opts button").forEach((b) => (b.disabled = true));
  const next = await call("answer", { testId: s.testId, pos: s.pos, choice });
  busy = false;
  if (!next) return app.querySelectorAll("#opts button").forEach((b) => (b.disabled = false));
  if (next.right !== undefined) toast(next.right ? T.right : T.wrong, 800);
  play(next);
  const count = s.pos + 1;
  if (s.kind !== "train" && !next.done && count % 5 === 0) toast(T.mot[(count / 5 - 1) % T.mot.length], 2000, true);
}

async function finished(s) {
  play.state = null;
  await refresh();
  if (s.kind === "train") show(`<div class="card center"><h2>${T.done}</h2></div><button class="primary" data-a="tab" data-v="train">${T.back}</button>`);
  else if (s.kind === "tour") show(`<div class="card center"><h2>⚔️ ${T.played}</h2><div class="big">${s.score}</div><p>${T.points} · ${s.correct}/${s.total}</p></div><button data-a="tab" data-v="tour">${T.back}</button>`);
  else { tab = "home"; drawNav(); pages.home(); }
  toast("🎉", 900, true);
}


function go(name) { tab = name; play.state = null; drawNav(); pages[name](); }
async function start(data) { const s = await call("start", data); if (s) play(s); }
async function reload(page) { await refresh(); pages[page](); }

const actions = {
  world: () => { location.href = "world.html" + location.hash; },
  tab: async (v) => { await refresh(); go(v); },
  page: (v) => pages[v](),
  rateBy: (v) => pages.rate(v),
  iq: () => start({ kind: "iq" }),
  mode: (v) => start({ kind: "train", mode: v }),
  tourPlay: (v) => start({ kind: "tour", tournamentId: +v }),
  pick: (v) => answer(+v),
  start: (v) => openGame("play", { mode: v }),
  tourGame: (v) => openGame("play", { mode: "tour", tour: +v }),
  async leave() { await call("leave", { id: S.g.id }); go("game"); },
  shareGame() { tga.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(`https://t.me/${M.bot}?start=g_${S.g.id}`)}&text=${encodeURIComponent("♟ " + G.checkers)}`); },
  cell(v) {
    const i = +v, g = S?.g;
    if (!g || S.busy || g.status !== "play" || g.turn !== g.me) return;
    const next = [...S.sel, i];
    const fits = g.legal.filter((m) => next.every((s, k) => m.path[k] === s));
    if (S.sel.length && fits.length) {
      S.sel = next;
      const done = fits.find((m) => m.path.length === next.length);
      if (done) return playMove(done.path);
    } else S.sel = g.legal.some((m) => m.path[0] === i) ? [i] : [];
    S.fresh = false; drawGame();
  },
  chat() { S.chat = !S.chat; S.fresh = false; drawGame(); },
  say(v) { S.chat = false; toast(PHRASES[M.lang][+v], 900); sendGame("chat", { key: +v }); },
  resign() { if (confirm(T.sure)) sendGame("resign"); },
  drawBtn() { sendGame("draw"); toast("🤝", 800); },
  async daily() { const r = await call("daily"); if (r) { toast(`+${r.reward} 💎 · 🔥 ${r.streak}`, 1800, true); reload("home"); } },
  async shopBuy(v) { if (confirm(`${itemName(v)} — ${M.shop[v].price} 💎?`) && await call("shopBuy", { item: v })) { toast("✅", 1000, true); reload("shop"); } },
  async gift(v) { const to = prompt(G.giftTo); if (to && await call("shopBuy", { item: v, to })) { toast("🎁", 1200, true); reload("shop"); } },
  async equip(v) { const [slot, item] = v.split(":"); if (await call("equip", { slot, item })) reload("shop"); },
  async ask() { if (await call("askDiamonds", { amount: Number($("#amt").value) })) toast(G.sent, 1200); },
  channel(v) { tga.openTelegramLink(`https://t.me/${v.replace("@", "")}`); },
  async claim(v) { const r = await call("taskClaim", { id: +v }); if (r) { toast(`+${r.reward} 💎`, 1500, true); reload("gems"); } },
  async decide(v) { const [id, yes] = v.split(":"); if (await call("reqDecide", { id: +id, ok: yes === "1" })) pages.admin(); },
  async taskCreate() { if (await call("taskCreate", { chat: $("#ch").value, reward: Number($("#rw").value), cap: Number($("#cp").value) })) pages.admin(); },
  async taskStop(v) { if (await call("taskStop", { id: +v })) pages.admin(); },
  async save() {
    const r = await call("profile", { name: $("#name").value, country: $("#country").value, lang: $("#lang").value });
    if (r) { await refresh(); pages.prof(); toast(T.saved, 1000); }
  },
  share() { tga.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(M.refLink)}&text=${encodeURIComponent("🧠 JARVIS IQ")}`); },
  async search() { const r = await call("search", { q: $("#q").value }); if (r) $("#found").innerHTML = rows(r.rows, (u) => u.iq); },
  async user(v) {
    const r = await call("user", { id: +v }); if (!r) return;
    const { other: o, mine: m } = r;
    const line = (label, a, b) => `<div class="list"><b style="margin:0;width:30%">${a ?? "—"}</b><span style="flex:1;text-align:center">${label}</span><b style="margin:0;width:30%;text-align:right">${b ?? "—"}</b></div>`;
    show(`<div class="card"><h2 class="center">${T.compare}</h2>${line("", T.you, `${flag(o.country)} ${nick(o)}`)}
      ${line("IQ", m.iq, o.iq)}${line("ELO", m.elo, o.elo)}${line(T.lvl, m.level, o.level)}${line("XP", m.xp, o.xp)}${line(T.tests, m.tests, o.tests)}</div>
      <button data-a="tab" data-v="${tab}">${T.back}</button>`);
  },
  async tourOpen() {
    const r = await call("tourOpen", { title: $("#mt").value, kind: $("#mk").value, hours: Number($("#mh").value), prize: Number($("#mp").value || 0) });
    if (r) { await refresh(); go("tour"); toast("✅", 1200, true); }
  },
  async tourFinish(v) { if (confirm(T.sure) && await call("tourFinish", { id: +v })) pages.tour(); },
  async tourCancel(v) { if (confirm(T.sure) && await call("tourCancel", { id: +v })) pages.tour(); },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (el && !el.disabled) { tga?.HapticFeedback?.impactOccurred?.("light"); actions[el.dataset.a](el.dataset.v); }
});

refresh().then((ok) => {
  if (!ok) return show(`<div class="card center">${T.err.auth}</div>`, false);
  loadTicker(); setInterval(loadTicker, 60_000);
  const g = Number(new URLSearchParams(location.search).get("g"));
  pages.home();
  if (g) openGame("join", { id: g });
});
