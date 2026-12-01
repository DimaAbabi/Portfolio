import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Localized } from './data/modelsData';

export type Lang = 'ru' | 'en' | 'cz' | 'lt';
/** Order of the buttons in the language switcher */
export const LANGS: Lang[] = ['en', 'cz', 'lt', 'ru'];

/** Locale used for number formatting (e.g. polygon counts: 103 276 / 103,276) */
export const LOCALES: Record<Lang, string> = { ru: 'ru-RU', en: 'en-US', cz: 'cs-CZ', lt: 'lt-LT' };

const dict = {
  role: { ru: '3D Environment & Prop Artist', en: '3D Environment & Prop Artist', cz: '3D Environment & Prop Artist', lt: '3D Environment & Prop Artist' },
  navModels: { ru: 'Модели', en: 'Models', cz: 'Modely', lt: 'Modeliai' },
  navAbout: { ru: 'О себе', en: 'About', cz: 'O mně', lt: 'Apie mane' },
  aboutTitle: { ru: 'О себе', en: 'About me', cz: 'O mně', lt: 'Apie mane' },
  aboutText: {
    ru: "Привет! Я 3D-художник. Создаю элементы окружения и игровые пропсы в Blender — от лоу-поли до хай-поли, с упором на оптимизацию и готовность к интеграции в игры. Буду рад поработать над интересными проектами!",
    en: "Hi! I'm a 3D artist creating environment assets and game props in Blender — from low-poly to high-poly, focused on optimization and game-engine readiness. Always excited to work on interesting projects!",
    cz: "Ahoj! Jsem 3D grafik. Tvořím prvky prostředí a herní rekvizity v Blenderu — od low-poly po high-poly, s důrazem na optimalizaci a připravenost pro herní enginy. Rád se zapojím do zajímavých projektů!",
    lt: "Labas! Esu 3D menininkas. Blenderyje kuriu aplinkos elementus ir žaidimų rekvizitus — nuo low-poly iki high-poly, daug dėmesio skirdamas optimizavimui ir pasirengimui integruoti į žaidimus. Mielai prisidėsiu prie įdomių projektų!",
  },
  toolsTitle: { ru: 'Инструменты', en: 'Toolkit', cz: 'Nástroje', lt: 'Įrankiai' },
  contactTitle: { ru: 'Связаться', en: 'Contact', cz: 'Kontakt', lt: 'Kontaktai' },
  copy: { ru: 'Копировать', en: 'Copy', cz: 'Kopírovat', lt: 'Kopijuoti' },
  copied: { ru: 'Скопировано!', en: 'Copied!', cz: 'Zkopírováno!', lt: 'Nukopijuota!' },
  galleryTitle: { ru: 'Каталог моделей', en: 'Model Catalog', cz: 'Katalog modelů', lt: 'Modelių katalogas' },
  filterType: { ru: 'Тип проекта', en: 'Project type', cz: 'Typ projektu', lt: 'Projekto tipas' },
  filterPoly: { ru: 'Полигонаж', en: 'Poly count', cz: 'Počet polygonů', lt: 'Poligonų kiekis' },
  all: { ru: 'Все', en: 'All', cz: 'Vše', lt: 'Visi' },
  client: { ru: 'Заказы', en: 'Client Work', cz: 'Zakázky', lt: 'Užsakymai' },
  personal: { ru: 'Личные', en: 'Personal', cz: 'Osobní', lt: 'Asmeniniai' },
  low: { ru: 'Low Poly', en: 'Low Poly', cz: 'Low Poly', lt: 'Low Poly' },
  mid: { ru: 'Mid Poly', en: 'Mid Poly', cz: 'Mid Poly', lt: 'Mid Poly' },
  high: { ru: 'High Poly', en: 'High Poly', cz: 'High Poly', lt: 'High Poly' },
  empty: { ru: 'Ничего не найдено', en: 'Nothing found', cz: 'Nic nenalezeno', lt: 'Nieko nerasta' },
  emptyHint: { ru: 'Попробуй другие фильтры', en: 'Try other filters', cz: 'Zkus jiné filtry', lt: 'Pabandyk kitus filtrus' },
  render: { ru: 'Рендер', en: 'Render', cz: 'Render', lt: 'Renderis' },
  wireframe: { ru: 'Сетка', en: 'Wireframe', cz: 'Drátový model', lt: 'Tinklelis' },
  category: { ru: 'Категория', en: 'Category', cz: 'Kategorie', lt: 'Kategorija' },
  polyType: { ru: 'Полигонаж', en: 'Poly type', cz: 'Typ polygonů', lt: 'Poligonų tipas' },
  tris: { ru: 'Полигоны / Tris', en: 'Polygons / Tris', cz: 'Polygony / Tris', lt: 'Poligonai / Tris' },
  software: { ru: 'Софт', en: 'Software', cz: 'Software', lt: 'Programinė įranga' },
  textures: { ru: 'Текстуры', en: 'Textures', cz: 'Textury', lt: 'Tekstūros' },
  tags: { ru: 'Теги', en: 'Tags', cz: 'Štítky', lt: 'Žymos' },
  description: { ru: 'Описание', en: 'Description', cz: 'Popis', lt: 'Aprašymas' },
  prevModel: { ru: 'Пред.', en: 'Prev', cz: 'Předch.', lt: 'Ankst.' },
  nextModel: { ru: 'След.', en: 'Next', cz: 'Další', lt: 'Kitas' },
  fullscreen: { ru: 'Полный экран', en: 'Fullscreen', cz: 'Celá obrazovka', lt: 'Visas ekranas' },
  back: { ru: 'Назад', en: 'Back', cz: 'Zpět', lt: 'Atgal' },
  close: { ru: 'Закрыть', en: 'Close', cz: 'Zavřít', lt: 'Uždaryti' },
  prevTrack: { ru: 'Предыдущий трек', en: 'Previous track', cz: 'Předchozí skladba', lt: 'Ankstesnis takelis' },
  nextTrack: { ru: 'Следующий трек', en: 'Next track', cz: 'Další skladba', lt: 'Kitas takelis' },
  play: { ru: 'Играть', en: 'Play', cz: 'Přehrát', lt: 'Groti' },
  pause: { ru: 'Пауза', en: 'Pause', cz: 'Pauza', lt: 'Pauzė' },
  mute: { ru: 'Выключить звук', en: 'Mute', cz: 'Ztlumit', lt: 'Išjungti garsą' },
  unmute: { ru: 'Включить звук', en: 'Unmute', cz: 'Zrušit ztlumení', lt: 'Įjungti garsą' },
  volume: { ru: 'Громкость', en: 'Volume', cz: 'Hlasitost', lt: 'Garsumas' },
  tag_Environment: { ru: 'Окружение', en: 'Environment', cz: 'Prostředí', lt: 'Aplinka' },
  tag_Weapon: { ru: 'Оружие', en: 'Weapon', cz: 'Zbraň', lt: 'Ginklas' },
  tag_Prop: { ru: 'Пропс', en: 'Prop', cz: 'Rekvizita', lt: 'Rekvizitas' },
  tag_Architecture: { ru: 'Архитектура', en: 'Architecture', cz: 'Architektura', lt: 'Architektūra' },
  tag_Character: { ru: 'Персонаж', en: 'Character', cz: 'Postava', lt: 'Personažas' },
} satisfies Record<string, Localized>;

export type DictKey = keyof typeof dict;

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey) => string;
  /** Pick the current language from a localized object (falls back to EN, then RU). */
  l: (value: Localized) => string;
  /** Translate a tag name; unknown tags are returned as-is. */
  tag: (name: string) => string;
  /** Format a number for the current language */
  num: (n: number) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

/** A saved choice wins; first-time visitors (nothing in localStorage) always get English. */
function initialLang(): Lang {
  const saved = localStorage.getItem('lang');
  if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const anchor = useRef<{ el: Element; top: number } | null>(null);

  // Switch language WITHOUT the page jumping: texts above the viewport change length (e.g. the About bio),
  // which on iOS Safari (no native scroll anchoring) shifted everything you were looking at.
  // Remember an element in view + its position, and restore it right after the new texts render.
  const setLang = (next: Lang) => {
    if (next === lang) return;
    const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.4);
    anchor.current = el && el.closest('main') ? { el, top: el.getBoundingClientRect().top } : null;
    setLangState(next);
  };

  // useLayoutEffect: runs after the DOM update but BEFORE the browser paints → no visible flash/jump
  useLayoutEffect(() => {
    document.documentElement.lang = lang === 'cz' ? 'cs' : lang; // ISO code for Czech is "cs"
    localStorage.setItem('lang', lang);
    const a = anchor.current;
    anchor.current = null;
    if (a && a.el.isConnected) {
      const shift = a.el.getBoundingClientRect().top - a.top;
      if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: 'instant' });
    }
  }, [lang]);

  const value: I18nCtx = {
    lang,
    setLang,
    t: (key) => dict[key][lang],
    l: (v) => v[lang] || v.en || v.ru,
    tag: (name) => {
      const key = `tag_${name}` as DictKey;
      return key in dict ? dict[key][lang] : name;
    },
    num: (n) => n.toLocaleString(LOCALES[lang]),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
