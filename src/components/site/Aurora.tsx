import { useEffect, useRef, useState } from "react";

/**
 * Aurora ambient background: drifting radial gradients + subtle grain + a
 * cursor-reactive spotlight that tracks the pointer. Fixed to the viewport.
 *
 * Perf: the pointer spotlight is disabled on touch/coarse devices and when
 * the user prefers reduced motion. RAF only runs while a pointermove has been
 * observed recently, so idle tabs stay quiet.
 */
export function Aurora() {
  const spotRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setInteractive(true);

    let raf = 0;
    let dirty = false;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!dirty) {
        dirty = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${cx - 400}px, ${cy - 400}px, 0)`;
      }
      if (Math.abs(tx - cx) < 0.5 && Math.abs(ty - cy) < 0.5) {
        dirty = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient wash */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      {/* Drifting aurora blobs */}
      <div
        className="absolute -top-40 -left-40 h-[70vh] w-[70vh] rounded-full blur-3xl opacity-60 animate-aurora-drift"
        style={{ background: "radial-gradient(circle, oklch(0.65 0.24 285 / 0.55), transparent 60%)", willChange: "transform" }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[80vh] w-[80vh] rounded-full blur-3xl opacity-50 animate-aurora-drift"
        style={{
          background: "radial-gradient(circle, oklch(0.7 0.24 330 / 0.5), transparent 60%)",
          animationDelay: "-7s",
          willChange: "transform",
        }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-[60vh] w-[60vh] rounded-full blur-3xl opacity-40 animate-aurora-drift"
        style={{
          background: "radial-gradient(circle, oklch(0.72 0.22 200 / 0.55), transparent 60%)",
          animationDelay: "-14s",
          willChange: "transform",
        }}
      />

      {/* Cursor-reactive spotlight (desktop + fine pointer only) */}
      {interactive && (
        <div
          ref={spotRef}
          className="absolute h-[800px] w-[800px] rounded-full opacity-40 mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, oklch(0.9 0.05 250 / 0.25) 0%, transparent 60%)",
            willChange: "transform",
          }}
        />
      )}

      {/* Grain */}
      <div className="noise-overlay" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, oklch(0.03 0.005 260 / 0.7) 100%)",
        }}
      />
    </div>
  );
}
