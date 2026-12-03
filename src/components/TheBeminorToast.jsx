import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Disc3,
  X,
  ArrowRight,
  Instagram,
  Youtube,
  ExternalLink,
} from 'lucide-react';

const BEMINOR_URL = 'https://thebeminor.vercel.app';
const DEFAULT_LOGO_SRC = '/IMG_3376.png';

const TheBeminorToast = ({
  bandUrl = BEMINOR_URL,
  duration = 15000,
  isReady = true, // Bisa diisi {!showWelcome} dari App.jsx
  heroSelector = '#hero',
  onClose,
  lang = 'id',
}) => {
  const [canShow, setCanShow] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);

  const cardRef = useRef(null);
  const elapsedRef = useRef(0);

  const isEnglish = lang === 'en';

  // Tahan kemunculan sampai WelcomeScreen ("ENTER SITE") tertutup & masuk ke #hero
  useEffect(() => {
    if (!isReady || isDismissed) {
      setCanShow(false);
      return;
    }

    let revealTimeout = null;

    const isWelcomeOverlayActive = () => {
      const buttons = Array.from(document.querySelectorAll('button, a'));
      return buttons.some((el) => {
        const text = (el.textContent || '').trim().toUpperCase();
        if (!text.includes('ENTER SITE')) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
    };

    const checkHeroEntry = () => {
      if (isWelcomeOverlayActive()) return false;

      const heroEl = document.querySelector(heroSelector);
      if (!heroEl) return true;

      const rect = heroEl.getBoundingClientRect();
      return rect.height > 0 && rect.top < window.innerHeight;
    };

    const scheduleReveal = () => {
      if (revealTimeout) return;
      revealTimeout = setTimeout(() => {
        setCanShow(true);
      }, 1200);
    };

    if (checkHeroEntry()) {
      scheduleReveal();
      return () => clearTimeout(revealTimeout);
    }

    const observer = new MutationObserver(() => {
      if (checkHeroEntry()) {
        observer.disconnect();
        scheduleReveal();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    const fallbackPoll = setInterval(() => {
      if (checkHeroEntry()) {
        clearInterval(fallbackPoll);
        observer.disconnect();
        scheduleReveal();
      }
    }, 400);

    return () => {
      observer.disconnect();
      clearInterval(fallbackPoll);
      if (revealTimeout) clearTimeout(revealTimeout);
    };
  }, [isReady, isDismissed, heroSelector]);

  const handleClose = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setIsDismissed(true);
      setCanShow(false);
      onClose?.();
    },
    [onClose]
  );

  // Auto-hide progress timer (jeda otomatis saat di-hover)
  useEffect(() => {
    if (!canShow || isDismissed || isPaused) return;

    const tick = 100;
    const timer = setInterval(() => {
      elapsedRef.current += tick;
      const pct = Math.max(0, 100 - (elapsedRef.current / duration) * 100);
      setProgress(pct);

      if (elapsedRef.current >= duration) {
        clearInterval(timer);
        handleClose();
      }
    }, tick);

    return () => clearInterval(timer);
  }, [canShow, isDismissed, isPaused, duration, handleClose]);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--bx', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--by', `${e.clientY - rect.top}px`);
  };

  const targetUrl = `${(bandUrl || BEMINOR_URL).replace(/\/$/, '')}?ref=rzb-portfolio`;

  const copy = isEnglish
    ? {
        eyebrow: 'THE BEMINOR • ALT-ROCK BAND',
        title: 'Loud Guitars. Honest Lyrics.',
        message:
          'My active Magelang rock unit. Stream our releases, check live sessions, or book us on stage.',
        cta: 'Visit Band Web',
        close: 'Close The Beminor card',
      }
    : {
        eyebrow: 'THE BEMINOR • UNIT ALT-ROCK',
        title: 'Distorsi Jujur dari Magelang.',
        message:
          'Band aktif yang sedang aku bangun. Dengerin karya, intip aksi panggung, & info booking.',
        cta: 'Jelajahi Web Band',
        close: 'Tutup kartu The Beminor',
      };

  const isVisible = canShow && !isDismissed;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          ref={cardRef}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerMove={handlePointerMove}
          aria-label="The Beminor Band Promotion"
          className="group fixed bottom-24 left-4 right-4 z-[9998] mx-auto max-w-[385px] md:left-auto md:bottom-8 md:right-8 md:mx-0 md:w-[365px]"
        >
          <div
            style={{
              '--bx': '50%',
              '--by': '30%',
              backgroundColor: 'rgba(10, 15, 22, 0.96)',
              backdropFilter: 'blur(22px) saturate(155%)',
              WebkitBackdropFilter: 'blur(22px) saturate(155%)',
              boxShadow:
                '0 22px 60px rgba(0, 0, 0, 0.88), 0 0 0 1px rgba(45, 212, 191, 0.2)',
            }}
            className="relative overflow-hidden rounded-[22px] bg-[#0A0F16] p-4 md:p-5 text-white"
          >
            {/* Top Teal-to-Cyan Accent Line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-teal-400/80 to-cyan-400/80" />

            {/* Ambient & Cursor Spotlight */}
            <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-cyan-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-14 -left-12 h-32 w-32 rounded-full bg-teal-500/15 blur-3xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(230px circle at var(--bx) var(--by), rgba(20, 184, 166, 0.16), rgba(6, 182, 212, 0.08) 45%, transparent 75%)',
              }}
            />

            {/* Header: Band Logo + Hook Title + Close */}
            <div className="relative flex items-center gap-3.5">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-400/35 bg-gradient-to-br from-[#0F2429] to-[#0C1821] p-0.5 shadow-inner md:h-14 md:w-14">
                <img
                  src={DEFAULT_LOGO_SRC}
                  alt="The Beminor Band Logo"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_8px_#22d3ee] ring-2 ring-[#0A0F16]" />
                </span>
              </div>

              <div className="min-w-0 flex-1 pr-6 text-left">
                <p className="truncate bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] text-transparent md:text-[9px]">
                  {copy.eyebrow}
                </p>
                <h3 className="mt-0.5 text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-white md:text-[16px]">
                  {copy.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label={copy.close}
                className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/8 text-slate-300 hover:bg-teal-500/20 hover:text-cyan-200 transition cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Concise Hook Description */}
            <p className="relative mt-2.5 text-left text-[11.5px] leading-[1.55] text-slate-200 md:text-[12px]">
              {copy.message}
            </p>

            {/* Footer: Social Links + Teal-to-Cyan Primary CTA */}
            <div className="relative mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 md:mt-3.5 md:pt-3">
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com/the_beminor"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram The Beminor"
                  className="text-slate-400 hover:text-teal-300 transition-colors"
                >
                  <Instagram size={14} />
                </a>
                <a
                  href="https://youtube.com/@thebeminor"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube The Beminor"
                  className="text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  <Youtube size={15} />
                </a>
                <span className="font-mono text-[9px] text-slate-400">
                  Magelang
                </span>
              </div>

              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex min-h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 px-3.5 text-[10.5px] font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 md:min-h-9 md:px-4 md:text-[11px]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                <span>{copy.cta}</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                <ExternalLink className="h-2.5 w-2.5 opacity-80" />
              </a>
            </div>

            {/* Auto-Hide Teal-to-Cyan Progress Line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
              <div
                className="h-full bg-gradient-to-r from-teal-400 via-cyan-300 to-cyan-500 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default TheBeminorToast;