import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import gallery3 from "@/assets/gallery-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — LUXE FASHION" },
      { name: "description", content: "LUXE FASHION is a premium fashion house dedicated to luxury, innovation, and timeless style." },
      { property: "og:title", content: "About — LUXE FASHION" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pt-36 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Our Story</p>
          <h1 className="mt-4 font-display text-5xl leading-tight lg:text-7xl">A house of <span className="italic gold-text">heritage</span></h1>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            LUXE FASHION is a premium fashion destination dedicated to bringing luxury, innovation, and timeless style together. Our mission is to help individuals express confidence through carefully curated collections inspired by global fashion trends.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              { t: "Vision", d: "Redefining modern luxury." },
              { t: "Mission", d: "Empower individuality through craft." },
              { t: "Customer First", d: "Concierge service in every detail." },
              { t: "Sustainability", d: "Responsible sourcing, lasting quality." },
            ].map((b) => (
              <div key={b.t} className="border-l-2 border-gold/60 pl-4">
                <p className="text-sm font-semibold">{b.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="aspect-[4/5] overflow-hidden gold-border">
          <img src={gallery3} alt="LUXE Atelier" width={800} height={1000} className="h-full w-full object-cover" />
        </div>
      </section>
      <Footer />
    </div>
  );
}
