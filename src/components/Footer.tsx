import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, Linkedin, Twitter } from "lucide-react";

const socials = [
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { Icon: Twitter, href: "https://x.com", label: "X" },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/60 bg-background/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-wider">
              LUXE<span className="gold-text"> FASHION</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Premium fashion destination bringing luxury, innovation and timeless style to those who value individuality.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Quick Links</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/shop" className="hover:text-foreground">Shop</Link></li>
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Support</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Shipping</a></li>
              <li><a href="#" className="hover:text-foreground">Returns</a></li>
              <li><a href="#" className="hover:text-foreground">Size Guide</a></li>
              <li><a href="#" className="hover:text-foreground">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Newsletter</h4>
            <p className="mt-5 text-sm text-muted-foreground">
              Be first to know about new collections and exclusive offers.
            </p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-none border border-border/80 bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
              />
              <button className="bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-widest text-background transition-opacity hover:opacity-90">
                Join
              </button>
            </form>
            <div className="mt-6 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-gold hover:text-gold hover:shadow-gold-glow"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} LUXE FASHION. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">Crafted with care · Made for the discerning</p>
        </div>
      </div>
    </footer>
  );
}
