import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Grid3x3, Image as ImageIcon, X } from 'lucide-react';
import type { ModelItem } from '../data/modelsData';
import { useI18n } from '../i18n';
import { previewOf, url } from '../assets';

interface Props {
  models: ModelItem[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  /** Opens fullscreen with the current image and which view (render / wireframe) it is */
  onFullscreen: (image: string, view: View) => void;
  /** While the lightbox is open the modal ignores keyboard shortcuts */
  keyboardEnabled: boolean;
  /** When the model changes (e.g. ‹ › in fullscreen), open it in this view if it has wireframes */
  preferredView?: View;
}

export type View = 'render' | 'wire';

export default function ModelModal({ models, index, onIndexChange, onClose, onFullscreen, keyboardEnabled, preferredView }: Props) {
  const { t, l, tag, num } = useI18n();
  const model = models[index];
  const [view, setView] = useState<View>('render');
  const [wireIdx, setWireIdx] = useState(0);

  // Reset Render/Wireframe state DURING render when the model changes (not in a useEffect).
  // BUG FIX: the old useEffect reset ran one render too late, so e.g. viewing Room's wireframe 5/7 and
  // pressing Next asked Sci-Fi Chest (1 wireframe) for wires[5] → undefined → crash → whole page blank.
  const [shownId, setShownId] = useState(model.id);
  if (shownId !== model.id) {
    setShownId(model.id);
    // Fullscreen ‹ › keeps the wireframe view when the next model has one (else falls back to render)
    setView(preferredView === 'wire' && model.wireframeImages.length > 0 ? 'wire' : 'render');
    setWireIdx(0);
  }

  const wires = model.wireframeImages;
  const hasWire = wires.length > 0;
  const safeWire = Math.min(wireIdx, Math.max(0, wires.length - 1)); // belt and braces
  const currentImage = view === 'wire' && hasWire ? wires[safeWire] : model.renderImage;

  const go = (dir: 1 | -1) => onIndexChange((index + dir + models.length) % models.length);
  const goWire = (dir: 1 | -1) => setWireIdx((i) => (i + dir + wires.length) % wires.length);

  // Lock page scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!keyboardEnabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key.toLowerCase() === 'w' && hasWire) setView((v) => (v === 'render' ? 'wire' : 'render'));
      else if (e.key.toLowerCase() === 'f') onFullscreen(currentImage, view === 'wire' && hasWire ? 'wire' : 'render');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Preload only the two neighbouring renders + the first wireframe — not every wireframe at once
  // (Room alone has 7), to keep decoded-image memory low while flipping through models.
  useEffect(() => {
    for (const d of [1, -1]) {
      const m = models[(index + d + models.length) % models.length];
      new Image().src = previewOf(m.renderImage);
    }
    if (wires[0]) new Image().src = previewOf(wires[0]);
  }, [index]);
  useEffect(() => {
    if (view === 'wire') wires.forEach((w) => (new Image().src = previewOf(w)));
  }, [view, index]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="dialog"
      aria-modal="true"
      aria-label={l(model.title)}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="relative flex h-full w-full max-w-7xl flex-col overflow-y-auto border border-white/10 bg-[#0b0b10] shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:h-[min(88vh,820px)] sm:rounded-3xl lg:flex-row lg:overflow-hidden"
      >
        {/* ---------- Media ---------- */}
        <div className="relative flex min-h-[45vh] flex-1 flex-col bg-black/40 lg:min-h-0">
          <div className="relative flex-1 overflow-hidden">
            {/* Instant swap (no fade/crossfade) — overlapping semi-transparent frames made wire lines flicker */}
            <ModalImage key={currentImage} path={currentImage} alt={l(model.title)} />

            <button
              onClick={() => onFullscreen(currentImage, view === 'wire' && hasWire ? 'wire' : 'render')}
              aria-label={t('fullscreen')}
              title={`${t('fullscreen')} (F)`}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-black/70 text-snow/80 transition hover:border-accent/60 hover:text-accent"
            >
              <Expand size={18} />
            </button>

            <span className="absolute left-4 top-4 rounded-sm bg-black/75 px-2 py-1 text-xs font-semibold tabular-nums text-snow/60">
              {index + 1} / {models.length}
            </span>
          </div>

          {/* Render / Wireframe toggle */}
          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/5 p-4">
            {/* Render / Wireframe — same style as the catalog filters: transparent, cyan outline when active */}
            <div className="flex gap-2" role="tablist">
              {(['render', 'wire'] as const).map((v) => {
                const disabled = v === 'wire' && !hasWire;
                const active = view === v;
                return (
                  <button
                    key={v}
                    disabled={disabled}
                    onClick={() => setView(v)}
                    role="tab"
                    aria-selected={active}
                    className={`flex h-10 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold uppercase leading-snug tracking-wider transition-colors disabled:opacity-30 ${
                      active
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-white/15 bg-transparent text-snow/75 hover:border-accent/60 hover:text-snow'
                    }`}
                  >
                    {v === 'render' ? <ImageIcon size={15} /> : <Grid3x3 size={15} />}
                    {t(v === 'render' ? 'render' : 'wireframe')}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {view === 'wire' && wires.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex h-10 items-center gap-1 rounded-md border border-white/15 px-1"
                >
                  <IconBtn onClick={() => goWire(-1)} label="<">
                    <ChevronLeft size={16} />
                  </IconBtn>
                  <span className="w-12 text-center font-mono text-xs text-snow/70">
                    {safeWire + 1}/{wires.length}
                  </span>
                  <IconBtn onClick={() => goWire(1)} label=">">
                    <ChevronRight size={16} />
                  </IconBtn>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ---------- Info ---------- */}
        <aside className="flex w-full shrink-0 flex-col border-white/5 lg:w-[380px] lg:border-l">
          <div className="flex items-start gap-3 p-6 pb-4">
            <AnimatePresence mode="wait">
              <motion.h2
                key={model.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex-1 font-sans text-3xl font-bold leading-tight tracking-tight text-snow"
              >
                {l(model.title)}
              </motion.h2>
            </AnimatePresence>
            <IconBtn onClick={onClose} label={t('close')}>
              <X size={18} />
            </IconBtn>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <motion.dl
              key={model.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
            >
              <Row label={t('category')}>
                {t(model.category)}
              </Row>
              <Row label={t('polyType')}>
                {t(model.polyType)}
              </Row>
              {model.polygons > 0 && (
                <Row label={t('tris')}>
                  <span className="font-mono tabular-nums">{num(model.polygons)}</span>
                </Row>
              )}
              {model.software.length > 0 && (
                <Row label={t('software')}>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {model.software.map((s) => (
                      <span key={s} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </Row>
              )}
              {l(model.textures).trim() !== '' && (
                <Row label={t('textures')}>
                  {l(model.textures)}
                </Row>
              )}
              {model.tags.length > 0 && (
                <Row label={t('tags')}>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {model.tags.map((tg) => (
                      <span key={tg} className="text-xs text-snow/70">
                        #{tag(tg)}
                      </span>
                    ))}
                  </div>
                </Row>
              )}
              {hasWire && (
                <Row label={t('wireframe')}>
                  <span className="font-mono">{wires.length}</span>
                </Row>
              )}
            </motion.dl>

            {l(model.description).trim() !== '' && (
              <div className="mt-6">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-accent">
                  {t('description')}
                </h3>
                <p className="whitespace-pre-line text-sm leading-relaxed text-snow/70">{l(model.description)}</p>
              </div>
            )}
          </div>

          {/* Prev / next model */}
          <div className="flex items-center justify-between gap-3 border-t border-white/5 p-4">
            <NavBtn onClick={() => go(-1)} dir="prev" label={t('prevModel')} title={l(models[(index - 1 + models.length) % models.length].title)} />
            <NavBtn onClick={() => go(1)} dir="next" label={t('nextModel')} title={l(models[(index + 1) % models.length].title)} />
          </div>
        </aside>
      </motion.div>
    </motion.div>
  );
}

function ModalImage({ path, alt }: { path: string; alt: string }) {
  const [src, setSrc] = useState(previewOf(path));
  return (
    <img
      src={src}
      alt={alt}
      onError={() => src !== url(path) && setSrc(url(path))}
      className="pixelated absolute inset-0 h-full w-full select-none object-contain p-2"
      style={{ transition: 'none' }}
      draggable={false}
    />
  );
}

/** Info row: bold accent (cyan) label (no generic icons) + value */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/5 py-3 text-sm">
      <dt className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] leading-5 text-accent">{label}</dt>
      <dd className="text-right text-snow/90">{children}</dd>
    </div>
  );
}

function IconBtn({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-snow/60 transition hover:bg-white/5 hover:text-accent"
    >
      {children}
    </button>
  );
}

function NavBtn({ onClick, dir, label, title }: { onClick: () => void; dir: 'prev' | 'next'; label: string; title: string }) {
  const next = dir === 'next';
  const Arrow = next ? ChevronRight : ChevronLeft;
  return (
    // Flex-centred: arrow + text block sit in the middle of the button; padding 12px 24px
    <button
      onClick={onClick}
      className={`press group flex min-w-0 flex-1 items-center justify-center gap-3 rounded-md border border-white/[0.08] bg-white/[0.03] px-6 py-3 hover:border-accent/50 ${
        next ? 'flex-row-reverse' : ''
      }`}
    >
      <Arrow
        size={22}
        className="shrink-0 text-snow/60 transition-colors group-hover:text-accent"
      />
      <span className="flex min-w-0 flex-col items-center justify-center text-center">
        <span className="text-sm font-semibold uppercase leading-snug tracking-[0.14em] text-snow/55 group-hover:text-accent">
          {label}
        </span>
        <span className="max-w-full truncate font-sans text-base font-medium leading-snug text-snow/90">{title}</span>
      </span>
    </button>
  );
}
