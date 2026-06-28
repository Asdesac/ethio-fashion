import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LUXE FASHION" },
      { name: "description", content: "Get in touch with LUXE FASHION concierge for private appointments, press, and styling." },
      { property: "og:title", content: "Contact — LUXE FASHION" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 pt-36 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Contact</p>
          <h1 className="mt-4 font-display text-5xl leading-tight lg:text-7xl">Let's <span className="italic gold-text">create</span></h1>
          <p className="mt-6 text-muted-foreground">For private appointments, press or styling sessions, our team is available globally.</p>
          <div className="mt-12 space-y-6 text-sm">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Atelier</p>
              <p className="mt-2 text-muted-foreground">12 Rue Saint-Honoré, Paris · 75001</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Concierge</p>
              <p className="mt-2 text-muted-foreground">concierge@luxefashion.com · +33 1 84 88 28 28</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); alert("Thank you — your message has been received."); }}
          className="glass space-y-5 p-8"
        >
          {[
            { name: "name", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "subject", label: "Subject", type: "text" },
          ].map((f) => (
            <div key={f.name}>
              <label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{f.label}</label>
              <input required type={f.type} name={f.name} className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-gold" />
            </div>
          ))}
          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Message</label>
            <textarea required name="message" rows={4} className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-gold" />
          </div>
          <button type="submit" className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-all hover:shadow-gold-glow">
            Send Message <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}
