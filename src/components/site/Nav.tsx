import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

const links = [
  "Store", "Mac", "iPad", "iPhone", "Watch", "Vision", "AirPods",
  "Intelligence", "Support",
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`glass-strong flex w-full max-w-6xl items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
            scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-2" aria-label="Apple home">
            <AppleGlyph className="h-5 w-5" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="group relative rounded-full px-3 py-1.5 text-[13px] font-medium text-foreground/80 transition hover:text-foreground"
                >
                  {l}
                  <span className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-foreground/60 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button className="rounded-full p-2 text-foreground/80 transition hover:bg-white/10 hover:text-foreground" aria-label="Search">
              <Search className="h-4 w-4" />
            </button>
            <button className="rounded-full p-2 text-foreground/80 transition hover:bg-white/10 hover:text-foreground" aria-label="Bag">
              <ShoppingBag className="h-4 w-4" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="rounded-full p-2 text-foreground/80 transition hover:bg-white/10 hover:text-foreground lg:hidden"
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] glass-strong px-6 pt-24"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 rounded-full p-2 hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <ul className="mx-auto flex max-w-md flex-col gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${l.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-4 text-3xl font-semibold tracking-tight text-gradient"
                  >
                    {l}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function AppleGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.05 12.03c-.03-2.7 2.2-4 2.3-4.06-1.26-1.84-3.21-2.09-3.9-2.12-1.66-.17-3.24.97-4.08.97-.86 0-2.14-.95-3.53-.92-1.81.03-3.49 1.05-4.42 2.67-1.9 3.29-.48 8.15 1.35 10.82.9 1.31 1.96 2.78 3.35 2.72 1.35-.05 1.86-.87 3.49-.87 1.63 0 2.09.87 3.52.84 1.45-.03 2.37-1.33 3.26-2.65 1.03-1.52 1.45-2.99 1.47-3.07-.03-.02-2.82-1.08-2.85-4.29zM14.6 4.15c.74-.9 1.25-2.15 1.11-3.4-1.07.04-2.38.71-3.15 1.6-.69.79-1.3 2.06-1.14 3.28 1.2.09 2.43-.6 3.18-1.48z" />
    </svg>
  );
}
