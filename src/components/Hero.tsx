import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import { siteConfig } from '../config';
import MenuButton from './MenuButton';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 140, damping: 20 } },
};

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-16 text-center">
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        className="flex flex-col items-center"
      >
        {/* Avatar — clean round cyan frame (.avatar-frame in index.css) */}
        <motion.div variants={item} className="mb-10">
          <img src="/Avatar/DiscordAvatar.png" alt={siteConfig.nickname} className="avatar-frame block h-32 w-32 sm:h-40 sm:w-40" />
        </motion.div>

        <motion.h1
          variants={item}
          className="font-pixel text-6xl leading-none tracking-tight text-snow drop-shadow-[0_4px_0_rgba(0,0,0,0.8)] sm:text-8xl"
        >
          {siteConfig.nickname}
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-sm font-semibold uppercase tracking-[0.32em] text-snow [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] sm:text-base">
          {t('role')}
        </motion.p>

        <motion.nav variants={item} className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <MenuButton size="lg" onClick={() => scrollTo('models')}>
            {t('navModels')}
          </MenuButton>
          <MenuButton size="lg" onClick={() => scrollTo('about')}>
            {t('navAbout')}
          </MenuButton>
        </motion.nav>
      </motion.div>
    </section>
  );
}
