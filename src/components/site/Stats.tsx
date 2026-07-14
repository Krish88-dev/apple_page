import { motion } from "framer-motion";

const stats = [
  { value: "2.4×", label: "Faster neural engine" },
  { value: "22 hr", label: "All-day battery" },
  { value: "100%", label: "Recycled aluminum" },
  { value: "0", label: "Data ever collected" },
];

export function Stats() {
  return (
    <section id="performance" className="relative py-40">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl hero-headline text-[clamp(2.5rem,6vw,5rem)] text-gradient"
        >
          Engineered at the atomic scale.
        </motion.h2>

        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ delay: i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-white/10 pt-6"
            >
              <div className="text-aurora hero-headline text-[clamp(2.5rem,5vw,4.5rem)]">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
