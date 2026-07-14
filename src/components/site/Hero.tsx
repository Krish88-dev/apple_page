import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroPhone from "@/assets/hero-iphone.png";

const words = ["Think.", "Different.", "Again."];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24"
    >
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Introducing · Apple Intelligence, Reimagined
        </motion.p>

        <h1 className="hero-headline text-[clamp(3.5rem,11vw,10.5rem)]">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 80, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.9 + i * 0.18,
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`mr-4 inline-block ${i === 1 ? "text-aurora" : "text-gradient"}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-xl text-balance text-lg text-muted-foreground md:text-xl"
        >
          A new era of intelligence, materials, and craft — engineered end to end.
          The most personal Apple experience ever created.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#iphone"
            className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:scale-[1.03]"
          >
            <span className="relative z-10">Watch the film</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          </a>
          <a
            href="#iphone"
            className="glass rounded-full px-7 py-3 text-sm font-medium text-foreground/90 transition hover:bg-white/10"
          >
            Explore the lineup ↓
          </a>
        </motion.div>
      </motion.div>

      {/* Floating hero device */}
      <motion.div
        style={{ y, scale, opacity }}
        className="pointer-events-none absolute inset-x-0 -bottom-20 z-[1] hidden justify-center md:flex"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(30px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 1.2, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="animate-float-y">
            <img
              src={heroPhone}
              alt=""
              width={780}
              height={780}
              className="h-[min(75vw,720px)] w-[min(75vw,720px)] object-contain drop-shadow-[0_60px_80px_rgba(120,80,255,0.35)]"
              fetchPriority="high"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-10 bottom-6 h-32 rounded-[50%] bg-[oklch(0.65_0.24_285/0.35)] blur-3xl animate-pulse-glow" />
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
      >
        Scroll
      </motion.div>
    </section>
  );
}
