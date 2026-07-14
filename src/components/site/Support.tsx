import { motion } from "framer-motion";
import {
  MessageCircle,
  Wrench,
  Package,
  ShieldCheck,
  BookOpen,
  ChevronRight,
  Search,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
} from "lucide-react";

const supportCards = [
  {
    icon: MessageCircle,
    title: "Contact Us",
    body: "Talk to a specialist. Whether it's a quick question or something more complex, we're here to help.",
    accent: "oklch(0.7 0.24 285 / 0.5)",
    link: "#",
  },
  {
    icon: Wrench,
    title: "Repairs & Service",
    body: "Get service and repair options for your Apple products — whether you have AppleCare+ or not.",
    accent: "oklch(0.72 0.22 200 / 0.5)",
    link: "#",
  },
  {
    icon: Package,
    title: "Check Order Status",
    body: "Track your orders. See delivery dates, tracking info, and order details — all in one place.",
    accent: "oklch(0.7 0.24 330 / 0.5)",
    link: "#",
  },
  {
    icon: ShieldCheck,
    title: "AppleCare+",
    body: "Extend your coverage. Get accidental damage protection, priority access, and express replacements.",
    accent: "oklch(0.68 0.2 235 / 0.5)",
    link: "#",
  },
  {
    icon: BookOpen,
    title: "User Guides",
    body: "Learn how to set up and use your Apple products with comprehensive guides and tutorials.",
    accent: "oklch(0.72 0.22 60 / 0.5)",
    link: "#",
  },
];

const quickLinks = [
  { icon: Smartphone, label: "iPhone", href: "#" },
  { icon: Laptop, label: "Mac", href: "#" },
  { icon: Tablet, label: "iPad", href: "#" },
  { icon: Watch, label: "Watch", href: "#" },
  { icon: Headphones, label: "AirPods", href: "#" },
];

export function Support() {
  return (
    <section id="support" className="relative overflow-hidden py-40">
      {/* Accent aurora glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-50"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 30%, oklch(0.65 0.24 285 / 0.2), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
          className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground"
        >
          Apple Support
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] hero-headline"
        >
          <span className="text-gradient">We&apos;re here to </span>
          <span className="text-aurora">help.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-lg text-muted-foreground"
        >
          Get the support you need — from setup to repair, AppleCare+ to
          one-on-one sessions. Apple Support has you covered.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl"
        >
          <div className="glass group relative flex items-center gap-3 rounded-2xl px-5 py-4 transition-all duration-500 hover:bg-white/[0.06] focus-within:ring-2 focus-within:ring-[oklch(0.7_0.18_285_/_0.6)]">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-foreground" />
            <input
              type="text"
              placeholder="Search for topics, products, and more…"
              className="w-full bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground/60 outline-none"
            />
          </div>
        </motion.div>

        {/* Quick Product Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {quickLinks.map((q, i) => (
            <motion.a
              key={q.label}
              href={q.href}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.35 + i * 0.06,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-medium text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08] hover:text-foreground"
            >
              <q.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              {q.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Support Cards Grid */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {supportCards.map((card, i) => (
            <motion.a
              key={card.title}
              href={card.link}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{
                delay: i * 0.08,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`glass group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06] ${
                i >= 3 ? "lg:col-span-1 md:col-span-1" : ""
              }`}
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: card.accent }}
              />

              <div className="relative z-10">
                <card.icon className="mb-6 h-6 w-6 text-foreground/70 transition-colors group-hover:text-foreground" />
                <h3 className="text-xl font-semibold tracking-tight text-gradient">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-[13px] font-medium text-aurora">
                  Learn more
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 flex flex-col items-center text-center"
        >
          <p className="max-w-md text-lg text-muted-foreground">
            Can&apos;t find what you need? Our support team is always just a
            conversation away.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:scale-[1.03]"
            >
              <span className="relative z-10">Get Support</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </a>
            <a
              href="#"
              className="glass rounded-full px-7 py-3 text-sm font-medium text-foreground/90 transition hover:bg-white/10"
            >
              Visit the Community
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
