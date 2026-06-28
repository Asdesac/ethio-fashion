import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Truck, Gem, ShieldCheck, Sparkles, RefreshCw, Headphones } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — LUXE FASHION" },
      { name: "description", content: "Worldwide shipping, personal styling, easy returns and 24/7 concierge for the LUXE FASHION client." },
      { property: "og:title", content: "Services — LUXE FASHION" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  { Icon: Truck, title: "Worldwide Shipping", desc: "Fast, insured and tracked delivery to over 120 countries." },
  { Icon: Gem, title: "Premium Quality", desc: "Heritage materials and atelier-level craftsmanship in every piece." },
  { Icon: ShieldCheck, title: "Secure Payments", desc: "Bank-grade encryption and trusted checkout." },
  { Icon: Sparkles, title: "Personal Styling", desc: "Private consultations with in-house style advisors." },
  { Icon: RefreshCw, title: "Easy Returns", desc: "Complimentary returns within 30 days, no questions asked." },
  { Icon: Headphones, title: "24/7 Concierge", desc: "Dedicated client services around the clock." },
];

function Services() {
  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pt-36 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">The Experience</p>
        <h1 className="mt-4 font-display text-5xl leading-tight lg:text-7xl">Crafted for you</h1>
        <div className="mt-16 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group bg-background p-10 transition-colors hover:bg-card">
              <s.Icon className="text-gold" size={28} strokeWidth={1.2} />
              <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
