const items = [
  "M4 Ultra", "Neural Engine", "Private Cloud", "ProMotion", "Liquid Glass",
  "Spatial Audio", "Titanium", "Photonic Engine", "Retina XDR", "USB-C",
  "MagSafe", "Face ID",
];

export function Marquee() {
  return (
    <section aria-hidden className="relative overflow-hidden border-y border-white/5 py-10">
      <div className="flex gap-16 whitespace-nowrap" style={{ animation: "shimmer 40s linear infinite" }}>
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight text-gradient opacity-50"
          >
            {item} <span className="mx-6 text-muted-foreground">·</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes shimmer { to { transform: translateX(-33.333%); } }`}</style>
    </section>
  );
}
