import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export interface Product {
  id: string;
  eyebrow: string;
  name: string;
  tagline: string;
  description: string;
  video: string;
  align?: "left" | "right";
  accent: string;
}

export function ProductShowcase({ product }: { product: Product }) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -80]);
  const rot = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.98]);

  const alignRight = product.align === "right";

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={product.id}
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden py-32"
    >

      {/* Accent aurora local to this section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-70"
        style={{
          background: `radial-gradient(60% 60% at ${alignRight ? "80%" : "20%"} 50%, ${product.accent}, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <motion.div
          style={{ y }}
          className={`order-2 ${alignRight ? "lg:order-1" : "lg:order-2"}`}
        >
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground"
          >
            {product.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient hero-headline text-[clamp(2.8rem,6vw,5.5rem)]"
          >
            {product.name}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-2xl font-light tracking-tight text-foreground/90 md:text-3xl"
          >
            {product.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            {product.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#"
              className="rounded-full bg-white px-6 py-2.5 text-[13px] font-medium text-black transition hover:scale-[1.04]"
            >
              Learn more
            </a>
            <a
              href="#"
              className="glass rounded-full px-6 py-2.5 text-[13px] font-medium text-foreground/90 transition hover:bg-white/10"
            >
              Buy
            </a>
          </motion.div>
        </motion.div>

        {/* Media */}
        <motion.div
          style={{ y: imgY, rotate: rot, scale }}
          className={`order-1 ${alignRight ? "lg:order-2" : "lg:order-1"} relative`}
        >
          <div className="animate-float-y">
            <div
              className="glass overflow-hidden rounded-[2rem]"
              style={{ boxShadow: `0 60px 140px -30px ${product.accent}` }}
            >
              <video
                ref={videoRef}
                src={product.video}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
