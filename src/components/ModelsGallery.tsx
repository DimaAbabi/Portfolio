import { useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { modelsData, type ModelItem } from '../data/modelsData';
import { useI18n, type DictKey } from '../i18n';
import { thumbOf, url } from '../assets';
import { SectionTitle } from './About';
import MenuButton from './MenuButton';

type TypeFilter = 'all' | ModelItem['category'];
type PolyFilter = 'all' | ModelItem['polyType'];

const TYPE_FILTERS: TypeFilter[] = ['all', 'client', 'personal'];
const POLY_FILTERS: PolyFilter[] = ['all', 'low', 'mid', 'high'];

const matches = (m: ModelItem, type: TypeFilter, poly: PolyFilter) =>
  (type === 'all' || m.category === type) && (poly === 'all' || m.polyType === poly);

/**
 * Catalog. PERFORMANCE: cards are plain <img> WebP thumbnails (720px, ~40 KB each, lazy-loaded).
 * There are no <canvas>/WebGL instances and no backdrop-filter on cards, so scrolling through the grid
 * keeps GPU memory flat.
 */
export default function ModelsGallery({ onOpen }: { onOpen: (list: ModelItem[], index: number) => void }) {
  const { t } = useI18n();
  const [type, setType] = useState<TypeFilter>('all');
  const [poly, setPoly] = useState<PolyFilter>('all');

  const filtered = useMemo(() => modelsData.filter((m) => matches(m, type, poly)), [type, poly]);
  const count = (tp: TypeFilter, pl: PolyFilter) => modelsData.filter((m) => matches(m, tp, pl)).length;

  return (
    // Semi-transparent dark overlay (rgba(6,8,13,0.85)) behind the catalog: the ocean GIF stays faintly visible,
    // the cards stay readable. Soft fade-in at the top so there is no hard edge.
    <div className="relative">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(6,8,13,0.85)_120px)]"
        aria-hidden
      />
      <section id="models" className="relative mx-auto max-w-7xl scroll-mt-4 px-6 pb-48 pt-28">
        <SectionTitle>{t('galleryTitle')}</SectionTitle>

        <div className="mb-10 flex flex-col gap-4">
          <FilterRow label={t('filterType')}>
            {TYPE_FILTERS.map((f) => (
              <MenuButton key={f} size="sm" active={type === f} onClick={() => setType(f)}>
                {t(f as DictKey)}
                <Count n={count(f, poly)} active={type === f} />
              </MenuButton>
            ))}
          </FilterRow>
          <FilterRow label={t('filterPoly')}>
            {POLY_FILTERS.map((f) => (
              <MenuButton key={f} size="sm" active={poly === f} onClick={() => setPoly(f)}>
                {t(f as DictKey)}
                <Count n={count(type, f)} active={poly === f} />
              </MenuButton>
            ))}
          </FilterRow>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => (
              <ModelCard key={m.id} model={m} index={i} onClick={() => onOpen(filtered, i)} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="slot flex flex-col items-center gap-2 rounded-md py-16 text-center">
            <SearchX size={30} className="text-snow/30" />
            <p className="text-lg font-semibold uppercase tracking-widest text-snow/60">{t('empty')}</p>
            <p className="text-base text-snow/45">{t('emptyHint')}</p>
          </div>
        )}
      </section>
    </div>
  );
}

function Count({ n, active }: { n: number; active: boolean }) {
  // Same font + size as the label so both sit on one baseline; only the opacity differs
  return <span className={active ? 'text-accent/60' : 'text-snow/35'}>{n}</span>;
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span className="w-44 shrink-0 text-sm font-semibold uppercase tracking-[0.18em] text-snow/50">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function ModelCard({ model, index, onClick }: { model: ModelItem; index: number; onClick: () => void }) {
  const { l, t, tag } = useI18n();
  const [src, setSrc] = useState(thumbOf(model.renderImage));
  const [loaded, setLoaded] = useState(false);

  return (
    // Entry/exit animation lives on the wrapper; hover (scale + glow) is pure CSS on .model-card,
    // so Framer's inline transform never overrides it.
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, delay: Math.min(index, 12) * 0.025 }}
    >
      <article
        onClick={onClick}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onClick())}
        tabIndex={0}
        role="button"
        aria-label={l(model.title)}
        data-cursor="view"
        className="slot model-card group relative h-full overflow-hidden rounded-md outline-none"
      >
        {/* Image well */}
        <div className="relative m-1.5 aspect-[16/10] overflow-hidden rounded-[3px] bg-[#0f131b]">
          {!loaded && <div className="absolute inset-0 animate-pulse bg-white/[0.03]" />}
          <img
            src={src}
            alt={l(model.title)}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => src !== url(model.renderImage) && setSrc(url(model.renderImage))}
            className={`pixelated h-full w-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="absolute left-2 top-2 flex gap-1.5">
            <span className="pixel-badge">{t(model.polyType)}</span>
            {model.category === 'client' && <span className="pixel-badge is-accent">{t('client')}</span>}
          </div>
        </div>

        <div className="px-3 pb-3 pt-1.5">
          <h3 className="truncate font-sans text-lg font-semibold leading-tight tracking-tight text-snow transition-colors group-hover:text-accent">
            {l(model.title)}
          </h3>
          <div className="mt-1.5 flex flex-wrap gap-x-2.5">
            {model.tags.map((tg) => (
              <span key={tg} className="text-sm text-snow/55">
                #{tag(tg)}
              </span>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  );
}
