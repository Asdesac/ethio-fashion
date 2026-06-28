import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Truck, Gem, ShieldCheck, Sparkles, RefreshCw, Headphones, Star, Quote } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import heroModel from "@/assets/hero-model.jpg";
import collectionWomen from "@/assets/collection-women.jpg";
import collectionMen from "@/assets/collection-men.jpg";
import collectionAccessories from "@/assets/collection-accessories.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productSunglasses from "@/assets/product-sunglasses.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LUXE FASHION — Redefining Modern Luxury" },
      { name: "description", content: "Discover luxury collections crafted for those who value elegance and individuality. Shop premium fashion, accessories and footwear." },
      { property: "og:title", content: "LUXE FASHION — Redefining Modern Luxury" },
      { property: "og:description", content: "Discover luxury collections crafted for those who value elegance." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <Navbar />
      <Hero />
      <Marquee />
      <Collections />
      <FeaturedProducts />
      <Services />
      <About />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* Particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-gold/40"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 border-l-2 border-gold pl-4 text-xs uppercase tracking-[0.3em] text-gold"
          >
            <Sparkles size={12} /> Autumn / Winter 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display text-[clamp(3rem,7vw,6.5rem)] font-light leading-[0.95] tracking-tight"
          >
            Redefining<br />
            <span className="italic">Modern </span>
            <span className="gold-text font-medium">Fashion</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            Discover luxury collections crafted for those who value elegance and individuality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/shop" className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-all hover:shadow-gold-glow">
              Shop Collection
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#gallery" className="group inline-flex items-center gap-3 border border-border px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold hover:text-gold">
              Explore Lookbook
            </a>
          </motion.div>

          <div className="mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-border/60 pt-8">
            {[
              { k: "120+", v: "Collections" },
              { k: "50K", v: "Members" },
              { k: "4.9★", v: "Rating" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-3xl gold-text">{s.k}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div style={{ y }} className="relative">
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative aspect-[3/4] overflow-hidden gold-border"
          >
            <img src={heroModel} alt="Luxury fashion model in black couture" width={1024} height={1536} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/20" />
          </motion.div>

          {/* Floating product chips */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-6 top-1/4 hidden glass p-3 lg:flex lg:items-center lg:gap-3"
          >
            <img src={productWatch} alt="" className="h-14 w-14 object-cover" width={56} height={56} />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold">Featured</p>
              <p className="text-xs">Onyx Chronograph</p>
              <p className="text-xs font-semibold">$3,200</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
            className="absolute -right-4 bottom-12 hidden glass p-3 lg:flex lg:items-center lg:gap-3"
          >
            <img src={productSunglasses} alt="" className="h-14 w-14 object-cover" width={56} height={56} />
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold">New</p>
              <p className="text-xs">Aurum Aviators</p>
              <p className="text-xs font-semibold">$540</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- MARQUEE ---------- */
function Marquee() {
  const words = ["Couture", "•", "Atelier", "•", "Heritage", "•", "Craft", "•", "Avant-Garde", "•", "Timeless", "•"];
  return (
    <div className="border-y border-border/60 bg-background/40 py-6 overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className={`font-display text-3xl ${w === "•" ? "text-gold" : "text-muted-foreground"}`}>
            {w}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- COLLECTIONS ---------- */
function Collections() {
  const items = [
    { title: "Women's Collection", subtitle: "Elegance refined", image: collectionWomen, span: "lg:row-span-2" },
    { title: "Men's Collection", subtitle: "Tailored modernity", image: collectionMen, span: "" },
    { title: "Luxury Accessories", subtitle: "Crafted details", image: collectionAccessories, span: "" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <SectionHeader eyebrow="Curated" title="Featured Collections" />
      <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:grid-rows-2">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className={`group relative overflow-hidden ${it.span} min-h-[420px]`}
          >
            <img src={it.image} alt={it.title} loading="lazy" width={900} height={1200} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{it.subtitle}</p>
              <h3 className="mt-3 font-display text-4xl">{it.title}</h3>
              <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold">
                Discover <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FEATURED PRODUCTS ---------- */
function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10" id="shop">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader eyebrow="Edit" title="The Signature Edit" />
        <Link to="/shop" className="text-xs uppercase tracking-[0.2em] text-gold hover:underline">
          View all →
        </Link>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  const services = [
    { Icon: Truck, title: "Worldwide Shipping", desc: "Fast, insured and tracked delivery to over 120 countries." },
    { Icon: Gem, title: "Premium Quality", desc: "Heritage materials and atelier-level craftsmanship in every piece." },
    { Icon: ShieldCheck, title: "Secure Payments", desc: "Bank-grade encryption and trusted checkout you can rely on." },
    { Icon: Sparkles, title: "Personal Styling", desc: "Private consultations with our in-house style advisors." },
    { Icon: RefreshCw, title: "Easy Returns", desc: "Complimentary returns within 30 days, no questions asked." },
    { Icon: Headphones, title: "24/7 Concierge", desc: "Dedicated client services around the clock, every day." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 lg:px-10" id="services">
      <SectionHeader eyebrow="The LUXE Experience" title="Crafted for the discerning" />
      <div className="mt-16 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group bg-background p-10 transition-colors hover:bg-card"
          >
            <s.Icon className="text-gold transition-transform group-hover:scale-110" size={28} strokeWidth={1.2} />
            <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden gold-border"
        >
          <img src={gallery3} alt="Atelier" loading="lazy" width={800} height={1000} className="h-full w-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Our Story</p>
          <h2 className="mt-6 font-display text-5xl leading-tight lg:text-6xl">
            A house built on <span className="italic gold-text">heritage</span> & vision.
          </h2>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            LUXE FASHION is a premium destination dedicated to bringing luxury, innovation and timeless style together. Our mission is to help individuals express confidence through carefully curated collections inspired by global fashion movements.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              { t: "Our Vision", d: "To redefine modern luxury for the next generation." },
              { t: "Our Mission", d: "Empower individuality through exceptional craft." },
              { t: "Customer First", d: "An intimate, concierge-level experience for every client." },
              { t: "Sustainability", d: "Responsible sourcing and lasting quality, by design." },
            ].map((b) => (
              <div key={b.t} className="border-l-2 border-gold/60 pl-4">
                <p className="text-sm font-semibold text-foreground">{b.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const reviews = [
    { name: "Isabella Moreau", role: "Editor, Vogue Paris", text: "LUXE has reset what I expect from an online fashion house. Every piece feels intentional, every interaction considered." },
    { name: "Daniel Okafor", role: "Creative Director", text: "The quality and the styling service is unmatched. Their team curates with real understanding of personal aesthetic." },
    { name: "Mei Tanaka", role: "Architect", text: "Cinematic packaging, exquisite tailoring. It's how luxury should feel in 2026." },
  ];
  return (
    <section className="bg-card/30 py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow="Voices" title="Loved by tastemakers" />
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass p-8"
            >
              <Quote className="text-gold" size={28} />
              <blockquote className="mt-4 font-display text-xl leading-relaxed">"{r.text}"</blockquote>
              <div className="mt-6 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} className="fill-gold" />)}
              </div>
              <figcaption className="mt-4 text-sm">
                <p className="font-medium">{r.name}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{r.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Brand stats */}
        <div className="mt-20 grid grid-cols-2 gap-px bg-border/60 lg:grid-cols-4">
          {[
            { k: "50K+", v: "Happy Clients" },
            { k: "120", v: "Countries" },
            { k: "98%", v: "Satisfaction" },
            { k: "15Y", v: "Of Craft" },
          ].map((s) => (
            <div key={s.v} className="bg-background p-10 text-center">
              <p className="font-display text-5xl gold-text">{s.k}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- GALLERY ---------- */
function Gallery() {
  const images = [
    { src: gallery1, h: "row-span-2" },
    { src: gallery2, h: "" },
    { src: gallery4, h: "row-span-2" },
    { src: gallery3, h: "" },
  ];
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <SectionHeader eyebrow="Lookbook" title="Through the lens" />
      <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[220px]">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`group relative overflow-hidden ${img.h}`}
          >
            <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
            <div className="absolute inset-0 bg-background/0 transition-colors duration-500 group-hover:bg-background/30" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Contact</p>
          <h2 className="mt-6 font-display text-5xl leading-tight lg:text-6xl">
            Let's <span className="italic gold-text">create</span> together.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            For private appointments, press enquiries, or styling sessions, our team is available globally.
          </p>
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

        <ContactForm />
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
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
          <input required type={f.type} name={f.name} className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold" />
        </div>
      ))}
      <div>
        <label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Message</label>
        <textarea required name="message" rows={4} className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold" />
      </div>
      <button type="submit" className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-all hover:shadow-gold-glow">
        Send Message <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </button>
    </motion.form>
  );
}

/* ---------- SHARED ---------- */
function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-5xl leading-tight lg:text-6xl">{title}</h2>
    </motion.div>
  );
}
