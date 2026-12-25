// IQ Trener Mini App | (c) 2026 @srjdnusa. Barcha huquqlar himoyalangan.
const tga = window.Telegram?.WebApp;
tga?.ready(); tga?.expand(); tga?.setHeaderColor?.("#08090b"); tga?.setBackgroundColor?.("#08090b");

const I = {
uz:{home:"Test",train:"Trener",rate:"Reyting",tour:"Turnir",prof:"Profil",admin:"Admin",
title:"Aql darajangizni aniqlang",sub:"30 savol · osondan murakkabga · 30 daqiqa",start:"IQ testni boshlash",
free:"Bepul: kuniga 1 ta test. Premium: cheksiz.",note:"Ball mashq uchun taxminiy baho, tibbiy xulosa emas.",
ready:"Natijangiz tayyor!",high:"IQ darajangiz yuqori!",unlockHint:"Ko'rish uchun Stars ulang va reytingda ko'tariling",
unlock:"Natijani ochish",bonusPay:"Bonus Stars bilan",yours:"IQ darajangiz",premium:"Premium",days:"kun",
perks:"Cheksiz test va IQ natijasi Stars to'lamasdan",until:"Premium muddati",
trainSub:"Bepul mashqlar. To'g'ri javob: +3 XP",logic:"Mantiq",numbers:"Raqamlar",shapes:"Shakllar",memory:"Xotira",
right:"To'g'ri! +3 XP",wrong:"Noto'g'ri",done:"Mashq tugadi!",back:"Ortga",lvl:"Lvl",streak:"Kunlik seriya",
best:"Eng yaxshi 30 natija",empty:"Hozircha bo'sh",search:"Ism, @username yoki ID",compare:"Solishtirish",you:"Siz",tests:"Testlar",
name:"Profil ismi",country:"Davlat",lang:"Til",save:"Saqlash",saved:"Saqlandi",invite:"Do'stlarni taklif qilish",
inviteSub:"Har 10 ta yangi do'st = 1 bonus Star",invited:"Takliflar",bonus:"Bonus Stars",
prize:"Sovrin",entry:"Qatnashish",gratis:"bepul",join:"Qatnashish",play:"Boshlash / davom etish",played:"Natijam",ended:"Tugagan",points:"ball",
ttitle:"Turnir nomi",hours:"Davomiyligi (soat)",price:"Qatnashish narxi (Stars, 0 = bepul)",create:"Turnir ochish",finish:"Yakunlash",cancel:"Bekor qilish",sure:"Aniqmi?",
stats:{users:"Foydalanuvchi",new_today:"Bugun yangi",premium:"Premium",tests:"IQ test",trainings:"Mashq",invited:"Taklif bilan",sales:"Sotuv",stars:"Stars",tournaments:"Turnir"},
err:{daily_limit:"Bugungi bepul test ishlatildi. Ertaga qayting yoki Premium oling.",closed:"Turnir yopilgan",unavailable:"Xizmat mavjud emas",no_bonus:"Bonus Stars yetarli emas",auth:"Botni Telegram ichida qayta oching",server:"Xatolik. Qayta urinib ko'ring"},
mot:["Zo'r boshlanish! Davom eting 💪","Miyangiz qizib oldi 🔥","Yarmi ortda! Siz uddalaysiz 🚀","Qiyin qismiga keldingiz — diqqat! 🧠","Oxirgi 5 ta. Bor kuchingiz bilan! 🏁"]},
ru:{home:"Тест",train:"Тренер",rate:"Рейтинг",tour:"Турнир",prof:"Профиль",admin:"Админ",
title:"Узнайте уровень интеллекта",sub:"30 вопросов · от простых к сложным · 30 минут",start:"Начать IQ-тест",
free:"Бесплатно: 1 тест в день. Premium: без лимита.",note:"Балл — приблизительная оценка, не медицинское заключение.",
ready:"Ваш результат готов!",high:"У вас высокий уровень IQ!",unlockHint:"Откройте за Stars и поднимайтесь в рейтинге",
unlock:"Открыть результат",bonusPay:"Бонусными Stars",yours:"Ваш IQ",premium:"Premium",days:"дней",
perks:"Тесты без лимита и IQ без оплаты Stars",until:"Premium до",
trainSub:"Бесплатные упражнения. Верный ответ: +3 XP",logic:"Логика",numbers:"Числа",shapes:"Фигуры",memory:"Память",
right:"Верно! +3 XP",wrong:"Неверно",done:"Тренировка окончена!",back:"Назад",lvl:"Ур.",streak:"Серия дней",
best:"Топ-30 результатов",empty:"Пока пусто",search:"Имя, @username или ID",compare:"Сравнение",you:"Вы",tests:"Тесты",
name:"Имя профиля",country:"Страна",lang:"Язык",save:"Сохранить",saved:"Сохранено",invite:"Пригласить друзей",
inviteSub:"Каждые 10 новых друзей = 1 бонусный Star",invited:"Приглашено",bonus:"Бонусные Stars",
prize:"Приз",entry:"Участие",gratis:"бесплатно",join:"Участвовать",play:"Начать / продолжить",played:"Мой результат",ended:"Завершён",points:"баллов",
ttitle:"Название турнира",hours:"Длительность (часы)",price:"Цена участия (Stars, 0 = бесплатно)",create:"Открыть турнир",finish:"Завершить",cancel:"Отменить",sure:"Точно?",
stats:{users:"Пользователи",new_today:"Новые сегодня",premium:"Premium",tests:"IQ-тесты",trainings:"Тренировки",invited:"По приглашению",sales:"Продажи",stars:"Stars",tournaments:"Турниры"},
err:{daily_limit:"Бесплатный тест на сегодня использован. Вернитесь завтра или возьмите Premium.",closed:"Турнир закрыт",unavailable:"Услуга недоступна",no_bonus:"Не хватает бонусных Stars",auth:"Откройте бота заново в Telegram",server:"Ошибка. Попробуйте ещё раз"},
mot:["Отличный старт! Дальше 💪","Мозг разогрелся 🔥","Половина позади! Вы справитесь 🚀","Начинается сложное — внимание! 🧠","Последние 5. Все силы! 🏁"]},
en:{home:"Test",train:"Trainer",rate:"Ranking",tour:"Tournament",prof:"Profile",admin:"Admin",
title:"Discover your IQ level",sub:"30 questions · easy to hard · 30 minutes",start:"Start IQ test",
free:"Free: 1 test a day. Premium: unlimited.",note:"The score is a practice estimate, not a medical assessment.",
ready:"Your result is ready!",high:"Your IQ level is high!",unlockHint:"Unlock it with Stars and climb the ranking",
unlock:"Unlock result",bonusPay:"Use bonus Stars",yours:"Your IQ",premium:"Premium",days:"days",
perks:"Unlimited tests and IQ results without paying Stars",until:"Premium until",
trainSub:"Free exercises. Correct answer: +3 XP",logic:"Logic",numbers:"Numbers",shapes:"Shapes",memory:"Memory",
right:"Correct! +3 XP",wrong:"Wrong",done:"Training complete!",back:"Back",lvl:"Lvl",streak:"Day streak",
best:"Top 30 results",empty:"Nothing yet",search:"Name, @username or ID",compare:"Comparison",you:"You",tests:"Tests",
name:"Profile name",country:"Country",lang:"Language",save:"Save",saved:"Saved",invite:"Invite friends",
inviteSub:"Every 10 new friends = 1 bonus Star",invited:"Invites",bonus:"Bonus Stars",
prize:"Prize",entry:"Entry",gratis:"free",join:"Join",play:"Start / continue",played:"My result",ended:"Ended",points:"points",
ttitle:"Tournament title",hours:"Duration (hours)",price:"Entry price (Stars, 0 = free)",create:"Create tournament",finish:"Finish",cancel:"Cancel",sure:"Are you sure?",
stats:{users:"Users",new_today:"New today",premium:"Premium",tests:"IQ tests",trainings:"Trainings",invited:"Invited",sales:"Sales",stars:"Stars",tournaments:"Tournaments"},
err:{daily_limit:"Today's free test is used. Come back tomorrow or get Premium.",closed:"Tournament is closed",unavailable:"Item unavailable",no_bonus:"Not enough bonus Stars",auth:"Reopen the bot inside Telegram",server:"Something went wrong. Try again"},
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
  if (r.error) { toast(T.err[r.error] || T.err.server); return null; }
  return r;
}

function toast(text, ms = 1900, party = false) {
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
  clearInterval(timer);
  app.innerHTML = html;
  nav.style.display = keepNav ? "flex" : "none";
  window.scrollTo(0, 0);
}

function drawNav() {
  const tabs = [["home", "🧠"], ["train", "🏋️"], ["rate", "🏆"], ["tour", "⚔️"], ["prof", "👤"], ...(M.admin ? [["admin", "⚙️"]] : [])];
  nav.innerHTML = tabs.map(([k, i]) => `<button data-a="tab" data-v="${k}" class="${k === tab ? "on" : ""}"><span>${i}</span>${T[k]}</button>`).join("");
}

async function refresh() {
  const me = await call("me");
  if (me) { M = me; T = I[M.lang]; document.documentElement.lang = M.lang; drawNav(); }
  return me;
}

function countUp(el, to) {
  const from = performance.now();
  const step = (now) => { const k = Math.min(1, (now - from) / 1200); el.textContent = Math.round(70 + (to - 70) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

function resultCard(res) {
  if (!res) return "";
  if (res.unlocked) return `<div class="card center"><p>${T.yours}</p><div class="big" data-iq="${res.iq}">${res.iq}</div></div>`;
  return `<div class="card center"><h2>${res.high ? T.high : T.ready}</h2><div class="big locked">•••</div><p>${T.unlockHint}</p>
    <button class="primary" data-a="buy" data-v="r:${res.testId}">${T.unlock} ${M.premium ? "" : "· " + M.prices.iq + " ⭐"}</button>
    ${M.bonus >= M.prices.iq ? `<button data-a="bonus" data-v="r:${res.testId}">${T.bonusPay}</button>` : ""}</div>`;
}

const premiumCard = () => `<div class="card"><h2>💎 ${T.premium}</h2><p class="mute">${T.perks}</p>
  ${M.premium ? `<p>${T.until}: ${new Date(M.premiumUntil).toLocaleDateString()}</p>` : ""}
  ${Object.entries(M.prices.premium).map(([d, p]) => `<button data-a="buy" data-v="p:${d}">${d} ${T.days} · ${p} ⭐</button>${M.bonus >= p ? `<button data-a="bonus" data-v="p:${d}">${T.bonusPay}</button>` : ""}`).join("")}</div>`;

const pages = {
  home() {
    show(`<h1>${T.title}</h1><p class="center mute">${T.sub}</p>
      <button class="primary" data-a="iq">🚀 ${T.start}</button><p class="center mute">${T.free}</p>
      ${resultCard(M.last)}${premiumCard()}<p class="center mute">${T.note}</p>`);
    const n = $("[data-iq]"); if (n) countUp(n, +n.dataset.iq);
  },
  train() {
    const base = 50 * (M.level - 1) ** 2, next = 50 * M.level ** 2;
    show(`<div class="card center"><h2>${T.lvl} ${M.level}</h2><div class="bar"><i style="width:${(100 * (M.xp - base)) / (next - base)}%"></i></div>
      <p class="mute">${M.xp} / ${next} XP · 🔥 ${T.streak}: ${M.streak}</p></div>
      <div class="card"><h2>${T.train}</h2><p class="mute">${T.trainSub}</p><div class="grid">
      ${[["logic", "🧩"], ["numbers", "🔢"], ["shapes", "🔷"], ["memory", "👁"]].map(([m, i]) => `<button data-a="mode" data-v="${m}">${i} ${T[m]}</button>`).join("")}</div></div>`);
  },
  async rate() {
    const r = await call("rating"); if (!r || tab !== "rate") return;
    show(`<div class="card"><input id="q" placeholder="${T.search}" maxlength="64"><button data-a="search">🔍</button><div id="found"></div></div>
      <div class="card"><h2>🏆 ${T.best}</h2>${rows(r.rows, (u) => u.iq)}</div>`);
  },
  async tour() {
    const r = await call("tournaments"); if (!r || tab !== "tour") return;
    show(r.rows.map((t) => `<div class="card"><h2>⚔️ ${esc(t.title)}</h2><p>🎁 ${T.prize}: ${esc(t.prize || "—")}</p>
      <p>⭐ ${T.entry}: ${t.price || T.gratis}</p><p class="mute">⏳ ${t.open ? new Date(t.endsAt).toLocaleString() : T.ended}</p>
      ${t.played ? `<button data-a="tourPlay" data-v="${t.id}">${T.played}</button>`
        : !t.open ? "" : t.joined || !t.price ? `<button class="primary" data-a="tourPlay" data-v="${t.id}">${T.play}</button>`
        : `<button class="primary" data-a="buy" data-v="t:${t.id}">${T.join} · ${t.price} ⭐</button>${M.bonus >= t.price ? `<button data-a="bonus" data-v="t:${t.id}">${T.bonusPay}</button>` : ""}`}
      ${rows(t.board, (u) => `${u.score} ${T.points}`)}
      ${M.admin && t.active ? `<div class="grid"><button data-a="tourFinish" data-v="${t.id}">${T.finish}</button><button data-a="tourCancel" data-v="${t.id}">${T.cancel}</button></div>` : ""}</div>`).join("")
      || `<div class="card center">${T.empty}</div>`);
  },
  prof() {
    const names = new Intl.DisplayNames([M.lang, "en"], { type: "region" });
    show(`<div class="card center"><h2>${flag(M.country)} ${esc(M.name)}</h2><div class="grid">
      <div class="stat"><b>${M.iq ?? "—"}</b>IQ</div><div class="stat"><b>${M.level}</b>${T.lvl}</div></div><p class="mute">ID: ${M.id}</p></div>
      <div class="card"><label>${T.name}<input id="name" value="${esc(M.name)}" maxlength="64"></label>
      <label>${T.country}<select id="country">${COUNTRIES.map((c) => `<option value="${c}" ${c === M.country ? "selected" : ""}>${flag(c)} ${names.of(c)}</option>`).join("")}</select></label>
      <label>${T.lang}<select id="lang">${[["uz", "O'zbek"], ["ru", "Русский"], ["en", "English"]].map(([k, v]) => `<option value="${k}" ${k === M.lang ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <button class="primary" data-a="save">${T.save}</button></div>
      <div class="card"><h2>🎁 ${T.invite}</h2><p class="mute">${T.inviteSub}</p><p>${T.invited}: ${M.invites} · ${T.bonus}: ${M.bonus} ⭐</p>
      <button data-a="share">${T.invite}</button></div>${premiumCard()}`);
  },
  async admin() {
    const s = await call("stats"); if (!s || tab !== "admin") return;
    show(`<div class="card"><div class="grid">${Object.entries(T.stats).map(([k, l]) => `<div class="stat"><b>${s[k]}</b>${l}</div>`).join("")}</div></div>
      <div class="card"><h2>${T.create}</h2><input id="t" placeholder="${T.ttitle}" maxlength="80"><input id="pz" placeholder="${T.prize}" maxlength="200">
      <input id="h" type="number" placeholder="${T.hours}" min="1" max="720"><input id="pr" type="number" placeholder="${T.price}" min="0">
      <button class="primary" data-a="tourCreate">${T.create}</button></div>`);
  },
};

function rows(list, value) {
  if (!list.length) return `<p class="mute center">${T.empty}</p>`;
  return list.map((u, i) => `<div class="list" data-a="user" data-v="${u.id}" style="animation-delay:${Math.min(i, 12) * 40}ms">
    <span class="num">${["🥇", "🥈", "🥉"][i] || i + 1}</span><span>${flag(u.country)} ${esc(u.name)}</span><b>${value(u) ?? "—"}</b></div>`).join("");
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
async function granted() { await refresh(); toast("✅", 1200, true); pages[tab](); }

const actions = {
  tab: (v) => go(v),
  iq: () => start({ kind: "iq" }),
  mode: (v) => start({ kind: "train", mode: v }),
  tourPlay: (v) => start({ kind: "tour", tournamentId: +v }),
  pick: (v) => answer(+v),
  async buy(v) {
    const r = await call("buy", { item: v });
    if (r?.granted) return granted();
    if (r?.link) tga.openInvoice(r.link, (status) => { if (status === "paid") setTimeout(granted, 1800); });
  },
  async bonus(v) { if (await call("buy", { item: v, bonus: true })) granted(); },
  async save() {
    const r = await call("profile", { name: $("#name").value, country: $("#country").value, lang: $("#lang").value });
    if (r) { await refresh(); pages.prof(); toast(T.saved, 1000); }
  },
  share() { tga.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(M.refLink)}&text=${encodeURIComponent("🧠 IQ Trener")}`); },
  async search() { const r = await call("search", { q: $("#q").value }); if (r) $("#found").innerHTML = rows(r.rows, (u) => u.iq); },
  async user(v) {
    const r = await call("user", { id: +v }); if (!r) return;
    const { other: o, mine: m } = r;
    const line = (label, a, b) => `<div class="list"><b style="margin:0;width:30%">${a ?? "—"}</b><span style="flex:1;text-align:center">${label}</span><b style="margin:0;width:30%;text-align:right">${b ?? "—"}</b></div>`;
    show(`<div class="card"><h2 class="center">${T.compare}</h2>${line("", T.you, `${flag(o.country)} ${esc(o.name)}`)}
      ${line("IQ", m.iq, o.iq)}${line(T.lvl, m.level, o.level)}${line("XP", m.xp, o.xp)}${line(T.tests, m.tests, o.tests)}</div>
      <button data-a="tab" data-v="${tab}">${T.back}</button>`);
  },
  async tourCreate() {
    const r = await call("tourCreate", { title: $("#t").value, prize: $("#pz").value, hours: Number($("#h").value), price: Number($("#pr").value) });
    if (r) { go("tour"); toast("✅", 1200, true); }
  },
  async tourFinish(v) { if (confirm(T.sure) && await call("tourFinish", { id: +v })) pages.tour(); },
  async tourCancel(v) { if (confirm(T.sure) && await call("tourCancel", { id: +v })) pages.tour(); },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (el && !el.disabled) { tga?.HapticFeedback?.impactOccurred?.("light"); actions[el.dataset.a](el.dataset.v); }
});

refresh().then((ok) => { if (ok) pages.home(); else show(`<div class="card center">${T.err.auth}</div>`, false); });
