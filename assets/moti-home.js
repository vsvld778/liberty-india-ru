import {j as jsx} from "./gems-4OlbFnM0.js";
import {MotiMarathon, motiSceneTitle, useMotiMarathon} from "./moti-marathon.js";

export const motiRoute = "/moti";

const words = {
  ru: {
    name: "Марафон Moti", academy: "Академия", home: "На главную", toAcademy: "В Академию",
    intro: "7 дней практики речи", start: "Начать бесплатно", open: "Открыть марафон",
    ready: (day, title) => `День ${day} из 7 · ${title}`, resume: day => `Открыть день ${day}`,
    waiting: (day, title) => `Сегодняшнее задание пройдено. Завтра — день ${day} · ${title}`, progress: "Мой прогресс",
    done: "Все 7 дней пройдены", result: "Посмотреть результат",
  },
  en: {
    name: "Moti Speaking Marathon", academy: "Academy", home: "Home", toAcademy: "Back to Academy",
    intro: "7 days of speaking practice", start: "Start for free", open: "Open marathon",
    ready: (day, title) => `Day ${day} of 7 · ${title}`, resume: day => `Open day ${day}`,
    waiting: (day, title) => `Done for today. Tomorrow is day ${day} · ${title}`, progress: "My progress",
    done: "All 7 days complete", result: "View result",
  },
  hinglish: {
    name: "Moti Speaking Marathon", academy: "Academy", home: "Home par", toAcademy: "Academy mein",
    intro: "Saat din bolne ki practice", start: "Muft shuru karein", open: "Marathon kholein",
    ready: (day, title) => `Din ${day}/7 · ${title}`, resume: day => `Din ${day} kholein`,
    waiting: (day, title) => `Aaj ka task poora. Kal din ${day} · ${title}`, progress: "Meri progress",
    done: "Saaton din poore", result: "Nateeja dekhein",
  },
};

function labels(lang) {
  return words[lang] || words.hinglish;
}

function entryText(state, lang) {
  const text = labels(lang);
  if (state.finished) return {status: text.done, action: text.result};
  const day = state.nextDay || 1;
  const title = motiSceneTitle(lang, day);
  if (!state.started) return {status: text.ready(day, title), action: text.start};
  if (state.isAvailable) return {status: text.ready(day, title), action: text.resume(day)};
  return {status: text.waiting(day, title), action: text.progress};
}

function entryLink(Link, origin, className, action) {
  return jsx.jsx(Link, {to: motiRoute, state: {motiOrigin: origin}, className, children: action});
}

export function MotiHomeCard({profileId, lang, Link}) {
  const state = useMotiMarathon(profileId);
  const text = labels(lang);
  const {status, action} = entryText(state, lang);
  return jsx.jsxs("section", {className: "card moti-home-card", "aria-labelledby": "moti-home-title", children: [
    jsx.jsxs("div", {className: "moti-home-copy", children: [
      jsx.jsx("h2", {id: "moti-home-title", children: text.name}),
      jsx.jsx("p", {children: status}),
      jsx.jsx("div", {className: "moti-home-steps", role: "progressbar", "aria-label": text.name,
        "aria-valuemin": 0, "aria-valuemax": 7, "aria-valuenow": state.completedDays, children:
        Array.from({length: 7}, (_, i) => jsx.jsx("span", {className: i < state.completedDays ? "filled" : undefined}, i)),
      }),
    ]}),
    entryLink(Link, "/", "btn primary", action),
  ]});
}

export function motiBanner(lang, Link) {
  const text = labels(lang);
  return {hatch: 1, art: "Moti", k: text.academy, title: text.name, p: text.intro,
    acts: entryLink(Link, "/", "btn sm", text.open)};
}

export function MotiAcademyEntry({profileId, lang, Link, icon}) {
  const state = useMotiMarathon(profileId);
  const text = labels(lang);
  const {status, action} = entryText(state, lang);
  return jsx.jsxs("div", {className: "card ac2-line", children: [icon,
    jsx.jsxs("span", {className: "ac2-lt", children: [jsx.jsx("b", {children: text.name}), " · ", status]}),
    entryLink(Link, "/academy", "ulink", action),
  ]});
}

export function MotiPage({profileId, lang, origin, Link, navigate, menu}) {
  const text = labels(lang);
  const back = origin === "/academy" ? text.toAcademy : text.home;
  const children = [jsx.jsx("span", {"aria-hidden": true, children: "‹"}, "arrow"), " ", back];
  return jsx.jsxs(jsx.Fragment, {children: [
    jsx.jsxs("header", {className: "top", children: [
      origin === "/" || origin === "/academy"
        ? jsx.jsx("button", {className: "ulink", type: "button", onClick: () => navigate(-1), children})
        : jsx.jsx(Link, {className: "ulink", to: "/", state: {fromMoti: true}, children}),
      jsx.jsx("div", {className: "sp"}), menu,
    ]}),
    jsx.jsx(MotiMarathon, {profileId, lang}, profileId),
  ]});
}
