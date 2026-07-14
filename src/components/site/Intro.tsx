import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Cinematic loading intro:
 *  - Pure black canvas fades up
 *  - Ambient aurora light sweeps behind the logo
 *  - Apple glyph strokes on, fills in, then breathes
 *  - Whole overlay lifts + blurs out, revealing the hero
 */
export function Intro({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Skip intro if user has already seen it this session
    if (sessionStorage.getItem("intro-played") === "1") {
      setVisible(false);
      onDone?.();
      return;
    }
    const t = setTimeout(() => {
      sessionStorage.setItem("intro-played", "1");
      setVisible(false);
      onDone?.();
    }, 3600);
    return () => clearTimeout(t);
  }, [onDone]);

  // Lock scroll while intro is on screen
  useEffect(() => {
    if (!visible) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            filter: "blur(20px)",
            scale: 1.08,
            transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
          aria-hidden
        >
          {/* Deep black wash that lifts to reveal the light */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-black"
          />

          {/* Ambient aurora light — sweeps in behind the logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div
              className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.7 0.24 285 / 0.55), transparent 60%)",
                animation: "intro-pulse 3.6s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
            <div
              className="absolute left-[35%] top-[45%] h-[50vh] w-[50vh] rounded-full blur-3xl opacity-70"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.72 0.22 200 / 0.5), transparent 60%)",
                animation: "intro-sweep-a 3.6s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
            <div
              className="absolute left-[60%] top-[50%] h-[55vh] w-[55vh] rounded-full blur-3xl opacity-70"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.7 0.24 330 / 0.5), transparent 60%)",
                animation: "intro-sweep-b 3.6s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
          </motion.div>

          {/* Vignette to keep the logo the hero */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 30%, black 85%)",
            }}
          />

          {/* Grain */}
          <div className="noise-overlay" />

          {/* Logo */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Soft light behind the glyph */}
              <div
                className="absolute inset-0 -z-10 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, oklch(1 0 0 / 0.35), transparent 70%)",
                }}
              />
              <AppleGlyphAnimated />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.4em" }}
              transition={{ delay: 1.8, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-[10px] font-medium uppercase text-white/50"
              style={{ letterSpacing: "0.4em" }}
            >
              Designed by Apple
            </motion.p>

            {/* Loading bar */}
            <div className="relative mt-6 h-px w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  delay: 0.8,
                  duration: 2.6,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="absolute inset-y-0 w-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.9 0.05 250 / 0.9), transparent)",
                }}
              />
            </div>
          </div>

          <style>{`
            @keyframes intro-pulse {
              0% { opacity: 0; transform: translate(-50%,-50%) scale(0.4); }
              50% { opacity: 1; transform: translate(-50%,-50%) scale(1.05); }
              100% { opacity: 0.9; transform: translate(-50%,-50%) scale(1); }
            }
            @keyframes intro-sweep-a {
              0% { transform: translate(-30%, 20%); opacity: 0; }
              60% { opacity: 0.9; }
              100% { transform: translate(10%, -10%); opacity: 0.6; }
            }
            @keyframes intro-sweep-b {
              0% { transform: translate(30%, 20%); opacity: 0; }
              60% { opacity: 0.9; }
              100% { transform: translate(-10%, -20%); opacity: 0.6; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppleGlyphAnimated() {
  // Stroke draws on, then fills in
  return (
    <svg
      viewBox="0 0 24 24"
      width="120"
      height="120"
      className="drop-shadow-[0_0_40px_rgba(255,255,255,0.45)]"
    >
      <motion.path
        d="M17.05 12.03c-.03-2.7 2.2-4 2.3-4.06-1.26-1.84-3.21-2.09-3.9-2.12-1.66-.17-3.24.97-4.08.97-.86 0-2.14-.95-3.53-.92-1.81.03-3.49 1.05-4.42 2.67-1.9 3.29-.48 8.15 1.35 10.82.9 1.31 1.96 2.78 3.35 2.72 1.35-.05 1.86-.87 3.49-.87 1.63 0 2.09.87 3.52.84 1.45-.03 2.37-1.33 3.26-2.65 1.03-1.52 1.45-2.99 1.47-3.07-.03-.02-2.82-1.08-2.85-4.29zM14.6 4.15c.74-.9 1.25-2.15 1.11-3.4-1.07.04-2.38.71-3.15 1.6-.69.79-1.3 2.06-1.14 3.28 1.2.09 2.43-.6 3.18-1.48z"
        stroke="white"
        strokeWidth="0.4"
        fill="white"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{
          pathLength: { delay: 0.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] },
          fillOpacity: { delay: 1.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        }}
      />
    </svg>
  );
}
