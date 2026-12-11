import {j as jsx, r as React} from "./gems-4OlbFnM0.js";
import {readLanguage, saveLanguage} from "./language.js";

const subscribers = new Set();
let currentLanguage = readLanguage();

function subscribe(onChange) {
  subscribers.add(onChange);
  return () => subscribers.delete(onChange);
}

function selectLanguage(language) {
  currentLanguage = saveLanguage(language);
  for (const onChange of subscribers) onChange();
}

export function useConceptLanguage() {
  return React.useSyncExternalStore(subscribe, () => currentLanguage);
}

export function textForLanguage(english, russian, hinglish) {
  if (currentLanguage === "ru") return russian;
  if (currentLanguage === "hinglish") return hinglish;
  return english;
}

export {localizedHref as conceptHref} from "./language.js";

export function ConceptLanguagePicker() {
  const selected = useConceptLanguage();
  const choices = [["hinglish", "Hinglish", "hi-Latn"], ["ru", "Русский", "ru"], ["en", "English", "en"]];
  return jsx.jsx("div", {
    className: "nv-acc", role: "group",
    style: {width: "max-content", maxWidth: "100%", marginBottom: 16},
    "aria-label": textForLanguage("Language", "Язык", "Bhaasha"),
    children: choices.map(([value, label, lang]) => jsx.jsx("button", {
      type: "button", lang,
      className: selected === value ? "on" : "",
      "aria-pressed": selected === value, onClick: () => selectLanguage(value),
      children: label
    }, value))
  });
}
