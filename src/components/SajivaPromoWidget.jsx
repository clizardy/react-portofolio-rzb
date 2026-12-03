import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaTimes,
  FaUtensils,
} from 'react-icons/fa';

const SAJIVA_URL = 'https://sajiva.vercel.app';
const DEFAULT_LOGO_SRC = '/sajiva white.png';

const SajivaPromoWidget = ({
  sajivaUrl = SAJIVA_URL,
  logoSrc = DEFAULT_LOGO_SRC,
  onClose,
  lang = 'id',
  theme = 'dark',
  duration = 20000,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [logoError, setLogoError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);

  const cardRef = useRef(null);
  const elapsedRef = useRef(0);

  const isEnglish = lang === 'en';
  const isDark = theme === 'dark';

  const resolvedLogoSrc =
    typeof logoSrc === 'string'
      ? logoSrc
      : logoSrc?.src || DEFAULT_LOGO_SRC;

  // Timer 17 detik (otomatis jeda saat kursor di atas pop-up)
  useEffect(() => {
    if (!isVisible || isPaused) return;

    const tick = 100;
    const timer = setInterval(() => {
      elapsedRef.current += tick;
      const remaining = Math.max(0, 100 - (elapsedRef.current / duration) * 100);
      setProgress(remaining);

      if (elapsedRef.current >= duration) {
        clearInterval(timer);
        setIsVisible(false);
        onClose?.();
      }
    }, tick);

    return () => clearInterval(timer);
  }, [isVisible, isPaused, duration, onClose]);

  const copy = isEnglish
    ? {
        eyebrow: 'SAJIVA • MAGELANG CULINARY',
        title: 'Authentic Gudeg, Freshly Cooked.',
        description:
          'Warm homemade gudeg & spicy krecek from Magelang. Limited daily batches—order online in seconds.',
        cta: 'Order Now',
        close: 'Close Sajiva promotion',
        note: 'Limited daily batch',
      }
    : {
        eyebrow: 'SAJIVA • KULINER MAGELANG',
        title: 'Gudeg Hangat, Masak Segar.',
        description:
          'Sajian rumahan Magelang dengan krecek pedas medok. Kuota terbatas tiap kloter—pesan langsung tanpa antre.',
        cta: 'Pesan Sekarang',
        close: 'Tutup promosi Sajiva',
        note: 'Kuota harian terbatas',
      };

  const surface = isDark
    ? 'border-white/12 bg-[#0D131F]/92 text-white shadow-[0_24px_70px_rgba(0,0,0,0.58)]'
    : 'border-amber-900/10 bg-white/95 text-slate-900 shadow-[0_24px_70px_rgba(15,23,42,0.18)]';

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const openSajiva = () => {
    const base = (sajivaUrl || SAJIVA_URL).replace(/\/$/, '');
    window.open(`${base}?ref=rzb-portfolio`, '_blank', 'noopener,noreferrer');
  };

  const closeWidget = (event) => {
    event.stopPropagation();
    setIsVisible(false);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          initial={{ opacity: 0, y: -14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          aria-label="Sajiva food promotion"
          style={{ '--spot-x': '50%', '--spot-y': '30%' }}
          className={`group fixed top-[54px] left-4 right-4 z-[9999] mx-auto max-w-[385px] overflow-hidden rounded-[22px] border backdrop-blur-2xl md:top-auto md:bottom-8 md:left-8 md:right-auto md:mx-0 md:w-[365px] md:rounded-[24px] ${surface}`}
        >
          {/* Ambient Glow & Interactive Cursor Spotlight */}
          <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-[#E6B18A]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-[#C76E4B]/15 blur-3xl" />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgba(230, 177, 138, 0.14), transparent 75%)',
            }}
          />

          <div className="relative p-3.5 md:p-5">
            {/* Header: Logo SAJIVA + Hook Utama + Close */}
            <div className="flex items-start gap-3 md:gap-3.5">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6B18A]/35 bg-white p-1.5 shadow-inner shadow-black/15 md:h-12 md:w-12 md:rounded-2xl">
                {!logoError ? (
                  <img
                    src={DEFAULT_LOGO_SRC}
                    alt="Logo SAJIVA"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <FaUtensils size={16} className="text-[#C76E4B]" />
                )}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0D131F]" />
                </span>
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <p className="truncate text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#E6B18A] md:text-[9px] md:tracking-[0.18em]">
                  {copy.eyebrow}
                </p>

                <h2 className="mt-0.5 pr-5 text-[15px] font-extrabold leading-snug tracking-[-0.025em] md:mt-1 md:text-[17px]">
                  {copy.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeWidget}
                aria-label={copy.close}
                className={`-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition cursor-pointer md:h-8 md:w-8 ${
                  isDark
                    ? 'text-slate-400 hover:bg-white/10 hover:text-white'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <FaTimes size={11} />
              </button>
            </div>

            {/* Deskripsi Singkat & Jelas */}
            <p
              className={`mt-2.5 text-[11.5px] leading-[1.55] md:mt-3 md:text-[12px] ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {copy.description}
            </p>

            {/* Footer CTA */}
            <div className="mt-3 flex items-center justify-between gap-2.5 border-t border-white/8 pt-2.5 md:mt-4 md:pt-3">
              <span
                className={`inline-flex items-center gap-1.5 truncate text-[9.5px] font-medium tracking-wide ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{copy.note}</span>
              </span>

              <button
                type="button"
                onClick={openSajiva}
                className="group/btn relative inline-flex min-h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#C76E4B] to-[#d67b57] px-4 text-[10.5px] font-bold text-white shadow-lg shadow-[#C76E4B]/25 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 cursor-pointer md:min-h-9 md:gap-2 md:px-4 md:text-[11px]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                <span>{copy.cta}</span>
                <FaArrowRight
                  size={9}
                  className="transition-transform group-hover/btn:translate-x-0.5"
                />
                <FaExternalLinkAlt size={8} className="opacity-70" />
              </button>
            </div>
          </div>

          {/* 17-Second Countdown Progress Line */}
          <div className="h-[2px] w-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-[#C76E4B] via-[#E6B18A] to-[#C76E4B] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default SajivaPromoWidget;