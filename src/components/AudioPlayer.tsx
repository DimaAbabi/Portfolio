import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import { url } from '../assets';

const TRACKS = [
  { file: 'End Of The Water - Mondo Loops.mp3', title: 'End Of The Water', artist: 'Mondo Loops' },
  { file: 'Wisp X - A Chat By The Ocean.mp3', title: 'A Chat By The Ocean', artist: 'Wisp X' },
  { file: 'let go - Kaiyo.mp3', title: 'let go', artist: 'Kaiyo' },
  { file: 'Night Coffee - S N U G.mp3', title: 'Night Coffee', artist: 'S N U G' },
  {
    file: 'Shimmering Nights (Yasumu & Mondo Loops) - As Featured On Lofi Girl - 4.A.M Study Sessions - Mondo Loops.mp3',
    title: 'Shimmering Nights',
    artist: 'Yasumu & Mondo Loops',
  },
  { file: 'Sunsets - Yasumu.mp3', title: 'Sunsets', artist: 'Yasumu' },
];

const readNum = (key: string, fallback: number) => {
  const raw = localStorage.getItem(key);
  const v = Number(raw);
  return raw !== null && Number.isFinite(v) ? v : fallback;
};

/**
 * Compact music player: one dark glass panel with a single border.
 *   left  — status dot (green while playing) + track title / artist (shown immediately)
 *   right — prev / play-pause / next + Spotify-style volume (thin line, round thumb) and mute
 * The <audio> element is headless. Music starts ONLY from the Play button — there is no global
 * click listener; Prev/Next keep playing only if music was already playing.
 */
export default function AudioPlayer() {
  const { t } = useI18n();
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantPlayRef = useRef(false); // true between the user pressing Play and pressing Pause

  const [index, setIndex] = useState(() => Math.floor(Math.random() * TRACKS.length));
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(() => readNum('volume', 40));
  const [muted, setMuted] = useState(() => localStorage.getItem('muted') === '1');

  const track = TRACKS[index];

  const play = () => {
    wantPlayRef.current = true;
    audioRef.current?.play().catch(() => setPlaying(false));
  };
  const pause = () => {
    wantPlayRef.current = false;
    audioRef.current?.pause();
  };
  const toggle = () => (playing ? pause() : play());

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = volume / 100;
    a.muted = muted;
    localStorage.setItem('volume', String(volume));
    localStorage.setItem('muted', muted ? '1' : '0');
  }, [volume, muted]);

  // Track changed (Prev/Next/ended): continue only if the user had pressed Play
  useEffect(() => {
    if (wantPlayRef.current) play();
  }, [index]);

  const next = () => setIndex((i) => (i + 1) % TRACKS.length);
  const prev = () => {
    const a = audioRef.current;
    if (a && a.currentTime > 3) a.currentTime = 0;
    else setIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
  };

  const setVol = (v: number) => {
    setVolume(v);
    if (v > 0 && muted) setMuted(false);
  };
  const shownVol = muted ? 0 : volume;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 24 }}
      className="glass fixed bottom-4 left-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-5 rounded-xl bg-[rgba(8,10,16,0.82)]! px-5 py-3.5"
    >
      <audio
        ref={audioRef}
        src={url(`/Music/${track.file}`)}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={next}
      />

      {/* Left: track info */}
      <TrackInfo title={track.title} artist={track.artist} playing={playing} />

      {/* Center: transport */}
      <div className="flex items-center gap-1">
        <CtrlButton onClick={prev} label={t('prevTrack')}>
          <PrevIcon />
        </CtrlButton>
        <button
          onClick={toggle}
          aria-label={playing ? t('pause') : t('play')}
          title={playing ? t('pause') : t('play')}
          className="grid h-9 w-9 place-items-center rounded-full bg-snow text-ink transition-colors hover:bg-white"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <CtrlButton onClick={next} label={t('nextTrack')}>
          <NextIcon />
        </CtrlButton>
      </div>

      {/* Right: volume */}
      <div className="flex items-center gap-2">
        <CtrlButton onClick={() => setMuted((m) => !m)} label={muted ? t('unmute') : t('mute')}>
          <SpeakerIcon level={shownVol} />
        </CtrlButton>
        <input
          type="range"
          min={0}
          max={100}
          value={shownVol}
          onChange={(e) => setVol(Number(e.target.value))}
          aria-label={t('volume')}
          className="volume-slider hidden w-24 sm:block"
          style={{ ['--val' as string]: `${shownVol}%` }}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

function TrackInfo({ title, artist, playing }: { title: string; artist: string; playing: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  // Long titles gently scroll back and forth instead of being cut off
  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (box && text) setShift(Math.min(0, box.clientWidth - text.scrollWidth));
  }, [title]);

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
          playing ? 'bg-accent shadow-[0_0_8px_rgba(0,229,255,0.75)]' : 'bg-white/35'
        }`}
        aria-hidden
      />
      <div className="flex w-40 min-w-0 flex-col gap-0.5 sm:w-48" title={`${title} — ${artist}`}>
        <div ref={boxRef} className="overflow-hidden">
          <div
            ref={textRef}
            className="w-max whitespace-nowrap text-[15px] font-semibold leading-snug text-white"
            style={shift < 0 ? { ['--shift' as string]: `${shift}px`, animation: 'marquee 8s ease-in-out infinite alternate' } : undefined}
          >
            {title}
          </div>
        </div>
        <div className="truncate text-[13px] leading-snug text-snow/85">{artist}</div>
      </div>
    </div>
  );
}

function CtrlButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-8 w-8 place-items-center rounded-full text-snow/85 transition-colors hover:text-white"
    >
      {children}
    </button>
  );
}

/* ---------- Smooth SVG icons (rounded joins, filled transport glyphs) ---------- */

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
  </svg>
);
const PauseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <rect x="6" y="4.5" width="4" height="15" rx="1.2" />
    <rect x="14" y="4.5" width="4" height="15" rx="1.2" />
  </svg>
);
const PrevIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <rect x="4" y="5" width="2.5" height="14" rx="1.1" />
    <path d="M19 6.13v11.74a1 1 0 0 1-1.53.85L8.4 13.1a1.3 1.3 0 0 1 0-2.2l9.07-5.62A1 1 0 0 1 19 6.13Z" />
  </svg>
);
const NextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <rect x="17.5" y="5" width="2.5" height="14" rx="1.1" />
    <path d="M5 6.13v11.74a1 1 0 0 0 1.53.85l9.07-5.62a1.3 1.3 0 0 0 0-2.2L6.53 5.28A1 1 0 0 0 5 6.13Z" />
  </svg>
);

/** Speaker with 0–2 sound waves, or an × when muted / volume 0 */
function SpeakerIcon({ level }: { level: number }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6.5 9H3.5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3L11 19V5Z" fill="currentColor" />
      {level === 0 ? (
        <>
          <path d="m16 9.5 5 5" />
          <path d="m21 9.5-5 5" />
        </>
      ) : (
        <>
          <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
          {level > 50 && <path d="M18.6 6.2a8.2 8.2 0 0 1 0 11.6" />}
        </>
      )}
    </svg>
  );
}
