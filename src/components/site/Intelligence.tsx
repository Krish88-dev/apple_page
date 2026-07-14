import { motion } from "framer-motion";
import { Sparkles, Cpu, Shield, Wand2 } from "lucide-react";

const features = [
  { icon: Sparkles, title: "Generative Everywhere", body: "Compose, summarize, and imagine — natively woven into every app you already love." },
  { icon: Cpu, title: "On-device by design", body: "A new neural engine runs frontier models locally. Faster. Cooler. Yours." },
  { icon: Shield, title: "Private Cloud Compute", body: "When more power is needed, your data is verified — never stored, never seen." },
  { icon: Wand2, title: "Personal context", body: "It understands you the way only Apple can — because it never leaves your world." },
];

export function Intelligence() {
  return (
    <section id="intelligence" className="relative overflow-hidden py-40">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
          className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Apple Intelligence
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] hero-headline"
        >
          <span className="text-gradient">Intelligence that&apos;s</span>{" "}
          <span className="text-aurora">personal.</span>{" "}
          <span className="text-gradient">Not invasive.</span>
        </motion.h2>

        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="glass group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: "oklch(0.7 0.24 285 / 0.5)" }}
              />
              <f.icon className="mb-6 h-5 w-5 text-foreground/70" />
              <h3 className="text-xl font-semibold tracking-tight text-gradient">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
