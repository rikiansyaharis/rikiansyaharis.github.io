import { id } from "./id";
import { en } from "./en";

export const translations = {
  id,
  en,
};

const DEFAULT_LANGUAGE = "en";
const LANGUAGE_KEY = "language";

export const getInitialLanguage = () => {
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

  return translations[savedLanguage]
    ? savedLanguage
    : DEFAULT_LANGUAGE;
};

export const saveLanguage = (language) => {
  if (translations[language]) {
    localStorage.setItem(LANGUAGE_KEY, language);
  }
};