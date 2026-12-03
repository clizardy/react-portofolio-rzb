import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  useInView,
} from "framer-motion";
import { wrap } from "@motionone/utils";

const MARQUEE_TEXT =
  "Editor • Photographer • Videographer • Musician • Frontend Engineer • Graphic Designer • ";

const Marquee = () => {
  const containerRef = useRef(null);
  // Deteksi apakah Marquee sedang terlihat di layar (dengan buffer 100px)
  const isInView = useInView(containerRef, { margin: "100px 0px" });

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Smooth physics: membuat perubahan kecepatan terasa halus
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  // Mengubah kecepatan scroll menjadi kecepatan gerakan teks
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // Magic Loop Logic
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {
    // Hentikan seluruh kalkulasi frame saat Marquee tidak terlihat di layar
    if (!isInView) return;

    // Batasi delta maks 64ms agar teks tidak melompat saat kembali masuk layar
    const safeDelta = Math.min(delta, 64);
    let moveBy = directionFactor.current * 2.5 * (safeDelta / 2000);

    const currentVelocity = velocityFactor.get();
    if (currentVelocity < 0) {
      directionFactor.current = -1;
    } else if (currentVelocity > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * currentVelocity;

    baseX.set(baseX.get() + moveBy);
  });

return (
    <div
      ref={containerRef}
      className="w-full min-h-[88px] md:min-h-[124px] flex items-center py-6 md:py-8 bg-indigo-200/40 dark:bg-black/30 overflow-hidden relative z-20"
    >
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div className="flex gap-6 will-change-transform" style={{ x }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="text-4xl lg:text-6xl leading-none font-extrabold font-sans uppercase text-transparent bg-clip-text bg-gradient-to-r from-neutral-600 to-neutral-900 dark:from-neutral-200 dark:to-neutral-500 tracking-tighter"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Marquee;