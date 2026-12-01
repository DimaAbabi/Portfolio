import { useState } from 'react';
import type { ModelItem } from './data/modelsData';
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';
import AudioPlayer from './components/AudioPlayer';
import LanguageSwitcher from './components/LanguageSwitcher';
import Hero from './components/Hero';
import About from './components/About';
import ModelsGallery from './components/ModelsGallery';
import ModelModal, { type View } from './components/ModelModal';
import FullscreenLightbox from './components/FullscreenLightbox';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const [modal, setModal] = useState<{ list: ModelItem[]; index: number } | null>(null);
  const [fullscreen, setFullscreen] = useState<{ image: string; view: View } | null>(null);

  // Fullscreen ‹ › : move to the previous/next model, KEEPING the current view.
  // Wireframe stays wireframe (first wireframe of the next model); if that model has none, show its render
  // for now — the wireframe preference is kept for the following models.
  // The modal underneath follows along (same model, same view), so "Back" returns exactly where you are.
  const stepFullscreen = (dir: 1 | -1) => {
    if (!modal || !fullscreen) return;
    const index = (modal.index + dir + modal.list.length) % modal.list.length;
    const next = modal.list[index];
    const image = fullscreen.view === 'wire' && next.wireframeImages.length > 0 ? next.wireframeImages[0] : next.renderImage;
    setModal({ ...modal, index });
    setFullscreen({ image, view: fullscreen.view });
  };

  return (
    <>
      {/* Atmosphere: pixel-art ocean GIF → vignette → film grain */}
      <Background />
      <div className="grain" aria-hidden />

      <CustomCursor />
      <LanguageSwitcher />
      <AudioPlayer />

      <main>
        <Hero />
        <About />
        <ModelsGallery onOpen={(list, index) => setModal({ list, index })} />
      </main>

      {/* If the viewer ever throws, close it instead of blanking the whole site.
          No AnimatePresence / exit animations here: closing removes the overlay from the DOM immediately,
          so another card can be clicked right away. */}
      <ErrorBoundary
        resetKey={modal ? 'open' : 'closed'}
        onError={() => {
          setFullscreen(null);
          setModal(null);
        }}
      >
        {modal && (
          <ModelModal
            models={modal.list}
            index={modal.index}
            onIndexChange={(index) => setModal({ ...modal, index })}
            onClose={() => {
              setFullscreen(null);
              setModal(null);
            }}
            onFullscreen={(image, view) => setFullscreen({ image, view })}
            keyboardEnabled={!fullscreen}
            preferredView={fullscreen?.view}
          />
        )}

        {fullscreen && (
          <FullscreenLightbox
            image={fullscreen.image}
            onBack={() => setFullscreen(null)}
            onPrev={modal ? () => stepFullscreen(-1) : undefined}
            onNext={modal ? () => stepFullscreen(1) : undefined}
          />
        )}
      </ErrorBoundary>
    </>
  );
}
