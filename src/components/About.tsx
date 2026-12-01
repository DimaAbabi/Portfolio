import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import { siteConfig } from '../config';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for non-secure contexts (e.g. opening the dev server via LAN IP)
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

export default function About() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const onCopy = async () => {
    await copyText(siteConfig.discordTag);
    setCopied(true);
  };

  return (
    <section id="about" className="flex min-h-[100svh] items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        className="glass relative w-full max-w-4xl rounded-2xl p-7 sm:p-10"
      >

        <h2 className="mb-8 font-pixel text-3xl uppercase tracking-wider text-snow sm:text-4xl">{t('aboutTitle')}</h2>

        {/* items-center: the bio vertically centres against the toolkit column, so no empty band at the bottom */}
        <div className="grid items-center gap-10 md:grid-cols-[1fr_17rem]">
          <div className="flex items-center gap-6">
            <img
              src="/Avatar/DiscordAvatar.png"
              alt=""
              className="avatar-frame hidden h-20 w-20 shrink-0 sm:block"
            />
            <p className="text-lg leading-relaxed text-snow/85 sm:text-xl">{t('aboutText')}</p>
          </div>

          <div className="flex flex-col gap-7 md:border-l md:border-white/[0.07] md:pl-8">
            <div>
              <Label>{t('toolsTitle')}</Label>
              <ul className="flex flex-col gap-2">
                {siteConfig.tools.map((tool) => (
                  <li
                    key={tool}
                    className="group flex items-center gap-3 rounded-md border border-white/[0.06] bg-black/30 px-3.5 py-3 text-base text-snow/90 transition-colors hover:border-accent/40"
                  >
                    {/* Official full-colour brand marks */}
                    <ToolLogo name={tool} />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Label>{t('contactTitle')}</Label>
              {/* Whole button copies; the caption itself flips to "COPIED!" for feedback */}
              <button
                onClick={onCopy}
                aria-live="polite"
                className={`press group flex w-full items-center gap-3 rounded-md border bg-black/30 px-3.5 py-3 text-left ${
                  copied ? 'border-accent/70' : 'border-white/10 hover:border-accent/60'
                }`}
              >
                <DiscordLogo />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-base font-medium">{siteConfig.discordTag}</span>
                  <span
                    className={`block text-sm font-semibold uppercase leading-snug tracking-wider transition-colors ${
                      copied ? 'text-accent' : 'text-snow/50 group-hover:text-accent'
                    }`}
                  >
                    {copied ? t('copied') : t('copy')}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-snow/55">{children}</h3>;
}

/** Section heading used by the catalog */
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="mb-9 flex items-center gap-4 font-pixel text-2xl uppercase tracking-wider text-snow sm:text-3xl"
    >
      <span className="h-3 w-3 bg-accent shadow-[0_0_12px_rgba(0,229,255,0.6)]" aria-hidden />
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" aria-hidden />
    </motion.h2>
  );
}

function ToolLogo({ name }: { name: string }) {
  if (/roblox/i.test(name)) return <RobloxStudioLogo />;
  if (/blender/i.test(name)) return <BlenderLogo />;
  return <span className="h-6 w-6 rounded bg-white/10" />;
}

/*
 * Brand marks. Blender uses the local image in public/logos/; Roblox Studio and Discord use official
 * glyph geometry from Simple Icons (CC0, simpleicons.org) in each brand's colour (no local file for them).
 */

/** Blender: local official artwork from public/logos/blender.png */
function BlenderLogo() {
  return (
    <img
      src="/logos/blender.png"
      alt="Blender"
      width={24}
      height={24}
      decoding="async"
      className="h-6 w-6 shrink-0 object-contain"
    />
  );
}

/** Roblox Studio: split tilted square in Studio blue (#00A2FF) */
function RobloxStudioLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <path
        fill="#00A2FF"
        d="M13.936 15.356 1.826 12.112 0 18.93 18.928 24l2.68-9.99-6.818-1.83-.854 3.176ZM5.072 0 2.394 9.992l6.816 1.83.854-3.178 12.11 3.246L24 5.072 5.072 0Z"
      />
    </svg>
  );
}

/** Discord: official Clyde mark in Blurple (#5865F2) */
function DiscordLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="#5865F2" aria-hidden className="shrink-0">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}
