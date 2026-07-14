import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Aurora } from "@/components/site/Aurora";
import { Intro } from "@/components/site/Intro";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import type { Product } from "@/components/site/ProductShowcase";

// Below-the-fold sections lazy-load so the hero paints faster.
const ProductShowcase = lazy(() =>
  import("@/components/site/ProductShowcase").then((m) => ({ default: m.ProductShowcase })),
);
const Intelligence = lazy(() =>
  import("@/components/site/Intelligence").then((m) => ({ default: m.Intelligence })),
);
const Stats = lazy(() =>
  import("@/components/site/Stats").then((m) => ({ default: m.Stats })),
);
const Support = lazy(() =>
  import("@/components/site/Support").then((m) => ({ default: m.Support })),
);
const Footer = lazy(() =>
  import("@/components/site/Footer").then((m) => ({ default: m.Footer })),
);

import phoneImg from "@/assets/hero-iphone.png";
import phoneVid from "@/assets/hero-iphone.mp4.asset.json";
import macVid from "@/assets/product-mac.mp4.asset.json";
import visionVid from "@/assets/product-vision.mp4.asset.json";
import watchVid from "@/assets/product-watch.mp4.asset.json";
import airpodsVid from "@/assets/product-airpods.mp4.asset.json";
import ipadVid from "@/assets/product-ipad.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apple — Think. Different. Again." },
      {
        name: "description",
        content:
          "A new era of Apple. Intelligence, materials, and craft — engineered end to end. The most personal Apple experience ever created.",
      },
      { property: "og:title", content: "Apple — Think. Different. Again." },
      { property: "og:description", content: "The next generation of Apple. Cinematic. Personal. Engineered end to end." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: phoneImg, fetchpriority: "high" },
    ],
  }),
  component: Home,
});

const products: Product[] = [
  {
    id: "iphone",
    eyebrow: "iPhone 17 Pro",
    name: "Titanium. Reforged.",
    tagline: "The lightest Pro ever. The most powerful iPhone ever.",
    description:
      "A grade-5 titanium unibody, milled to a tolerance of ten microns. Inside, the A19 Pro chip powers a new class of on-device intelligence.",
    video: phoneVid.url,
    align: "right",
    accent: "oklch(0.65 0.24 285 / 0.35)",
  },
  {
    id: "mac",
    eyebrow: "MacBook Pro · M5",
    name: "The workstation, distilled.",
    tagline: "A studio in your bag.",
    description:
      "M5 Max delivers up to 2.4× the neural performance of M4. Rendered on a Liquid Retina XDR display that redefines what a laptop can be.",
    video: macVid.url,
    align: "left",
    accent: "oklch(0.7 0.24 330 / 0.3)",
  },
  {
    id: "ipad",
    eyebrow: "iPad Pro · Ultra Retina",
    name: "Impossibly thin. Impossibly capable.",
    tagline: "Draw, edit, dream — at the speed of thought.",
    description:
      "Tandem OLED. Nano-texture glass. And the M5 chip inside a chassis just 5.1mm thin. This is the iPad, reimagined.",
    video: ipadVid.url,
    align: "right",
    accent: "oklch(0.7 0.2 300 / 0.3)",
  },
  {
    id: "watch",
    eyebrow: "Apple Watch Ultra 3",
    name: "For the edge of everywhere.",
    tagline: "Titanium. Sapphire. Unstoppable.",
    description:
      "A 3,000-nit always-on display. Precision dual-frequency GPS. And a new depth sensor rated to 100 meters. Your most vital companion.",
    video: watchVid.url,
    align: "left",
    accent: "oklch(0.72 0.22 60 / 0.35)",
  },
  {
    id: "airpods",
    eyebrow: "AirPods Pro 3",
    name: "Silence. Perfected.",
    tagline: "The world, on your terms.",
    description:
      "Adaptive Audio learns your environment in real time. A new H3 chip enables true lossless spatial audio and heart-rate sensing built in.",
    video: airpodsVid.url,
    align: "right",
    accent: "oklch(0.7 0.2 235 / 0.35)",
  },
  {
    id: "vision",
    eyebrow: "Apple Vision Pro 2",
    name: "Welcome to spatial.",
    tagline: "Your world, dimensionalized.",
    description:
      "Micro-OLED at 4K per eye. Real-time hand and eye tracking. And visionOS 3 — where your apps live in the space around you.",
    video: visionVid.url,
    align: "left",
    accent: "oklch(0.7 0.22 200 / 0.35)",
  },
];

function Home() {
  return (
    <div className="relative min-h-screen">
      <Intro />
      <Aurora />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Suspense fallback={<div className="min-h-screen" />}>
            {products.map((p) => (
              <ProductShowcase key={p.id} product={p} />
            ))}
            <Intelligence />
            <Stats />
            <Support />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
