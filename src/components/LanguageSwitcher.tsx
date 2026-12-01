import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { LANGS, useI18n } from '../i18n';

/** Language pill: a single 1px border, no glass inset/shadow (those read as a double outline). */
export default function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-white/15 bg-[#0b0d13]/80 p-1"
    >
      <Globe size={14} className="mx-1.5 text-snow/50" aria-hidden />
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className="relative flex items-center justify-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase leading-snug tracking-wider"
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-accent"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className={`relative transition-colors ${lang === l ? 'text-ink' : 'text-snow/60 hover:text-snow'}`}>
            {l}
          </span>
        </button>
      ))}
    </motion.div>
  );
}
