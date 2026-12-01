import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { previewOf, url } from '../assets';

interface Props {
  image: string;
  onBack: () => void;
  /** Cycle to the previous / next model without leaving fullscreen */
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Full-resolution image at 100vw × 100vh, with large ‹ › arrows (and ←/→ keys) to flip through models.
 * Each image is keyed by its path, so switching models fully resets the view (loading state, etc.).
 */
export default function FullscreenLightbox({ image, onBack, onPrev, onNext }: Props) {
  const { t } = useI18n();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace' || e.key.toLowerCase() === 'f') {
        e.preventDefault();
        onBack();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack, onPrev, onNext]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] h-screen w-screen bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
    >
      <FullImage key={image} image={image} />

      <button
        onClick={onBack}
        className="absolute left-5 top-5 flex items-center gap-2 rounded-md border border-white/15 bg-black/70 px-4 py-2.5 text-sm font-semibold uppercase tracking-wider text-snow/85 transition-colors hover:border-accent hover:text-accent"
      >
        <ArrowLeft size={16} />
        {t('back')}
      </button>

      {onPrev && (
        <SideArrow side="left" onClick={onPrev} label={t('prevModel')}>
          <ChevronLeft size={40} strokeWidth={2.25} />
        </SideArrow>
      )}
      {onNext && (
        <SideArrow side="right" onClick={onNext} label={t('nextModel')}>
          <ChevronRight size={40} strokeWidth={2.25} />
        </SideArrow>
      )}

    </motion.div>
  );
}

/** Light preview shows instantly; the full-res original replaces it the moment it has loaded (no fade) */
function FullImage({ image }: { image: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <img src={previewOf(image)} alt="" className="pixelated absolute inset-0 h-full w-full object-contain" aria-hidden />
      <img
        src={url(image)}
        alt=""
        onLoad={() => setLoaded(true)}
        className={`pixelated absolute inset-0 h-full w-full object-contain ${loaded ? 'visible' : 'invisible'}`}
        style={{ transition: 'none' }}
      />
      {!loaded && <Loader2 size={18} className="absolute bottom-5 right-5 animate-spin text-snow/40" aria-hidden />}
    </>
  );
}

function SideArrow({
  side,
  onClick,
  label,
  children,
}: {
  side: 'left' | 'right';
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`absolute top-1/2 grid h-20 w-14 -translate-y-1/2 place-items-center rounded-md border border-white/15 bg-black/60 text-snow/80 transition-colors hover:border-accent hover:text-accent ${
        side === 'left' ? 'left-5' : 'right-5'
      }`}
    >
      {children}
    </button>
  );
}
