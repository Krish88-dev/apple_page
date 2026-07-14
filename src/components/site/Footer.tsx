const columns = [
  { title: "Shop", items: ["Store", "Mac", "iPad", "iPhone", "Watch", "Vision Pro", "AirPods", "TV & Home"] },
  { title: "Services", items: ["Apple Music", "Apple TV+", "Apple Arcade", "iCloud+", "Apple One", "Apple Fitness+"] },
  { title: "Account", items: ["Manage Your ID", "Apple Store Account", "iCloud.com"] },
  { title: "Apple Values", items: ["Accessibility", "Education", "Environment", "Privacy", "Racial Equity", "Supplier Responsibility"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-[13px] font-semibold text-foreground">{c.title}</h4>
              <ul className="mt-4 space-y-2">
                {c.items.map((it) => (
                  <li key={it}>
                    <a href="#" className="text-[12px] text-muted-foreground transition hover:text-foreground">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-muted-foreground">
          <span>Copyright © 2026 Apple Inc. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Use</a>
            <a href="#" className="hover:text-foreground">Legal</a>
            <a href="#" className="hover:text-foreground">Site Map</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
