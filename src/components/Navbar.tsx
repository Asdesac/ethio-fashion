import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORY_TREE, type Gender } from "@/lib/products";

const secondaryLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const genders: Gender[] = ["Men", "Women", "Kids"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<Gender | null>(null);
  const [mobileGender, setMobileGender] = useState<Gender | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onMouseLeave={() => setHovered(null)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || hovered ? "glass border-b border-border/60" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <div className="flex items-center gap-10">
          <Link to="/" className="group flex shrink-0 items-center gap-2">
            <span className="font-display text-2xl font-semibold tracking-widest">
              ETHIO<span className="gold-text"> FASHION STORE</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {genders.map((g) => (
              <li
                key={g}
                onMouseEnter={() => setHovered(g)}
                className="relative"
              >
                <Link
                  to="/shop"
                  search={{ gender: g }}
                  className="group inline-flex items-center gap-1 text-sm font-medium uppercase tracking-[0.18em] text-foreground transition-colors hover:text-gold"
                >
                  {g}
                  <ChevronDown size={12} className={`transition-transform ${hovered === g ? "rotate-180" : ""}`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul className="hidden items-center gap-8 lg:flex">
          {secondaryLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="group relative text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button aria-label="Search" className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:text-gold lg:block">
            <Search size={18} />
          </button>
          <button aria-label="Account" className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:text-gold lg:block">
            <User size={18} />
          </button>
          <button aria-label="Cart" className="relative rounded-full p-2 text-muted-foreground transition-colors hover:text-gold">
            <ShoppingBag size={18} />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-background">
              2
            </span>
          </button>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-foreground lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 right-0 top-full hidden border-t border-border/60 bg-background/95 backdrop-blur-xl lg:block"
          >
            <div className="mx-auto grid max-w-7xl gap-10 px-10 py-10 lg:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Shop {hovered}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight">
                  The {hovered}'s edit, <span className="italic gold-text">curated</span>.
                </h3>
                <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                  Explore the season's most desired silhouettes and signature pieces.
                </p>
                <Link
                  to="/shop"
                  search={{ gender: hovered }}
                  onClick={() => setHovered(null)}
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:underline"
                >
                  View all {hovered} →
                </Link>
              </div>
              <ul className="grid grid-cols-3 gap-x-6 gap-y-2">
                {CATEGORY_TREE[hovered].map((sub) => (
                  <li key={sub}>
                    <Link
                      to="/shop"
                      search={{ gender: hovered, sub }}
                      onClick={() => setHovered(null)}
                      className="block py-2 text-sm text-muted-foreground transition-colors hover:text-gold"
                    >
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border/60 glass lg:hidden"
          >
            <div className="px-6 py-6">
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gold">Categories</p>
              <ul className="mb-6 space-y-1">
                {genders.map((g) => (
                  <li key={g}>
                    <button
                      onClick={() => setMobileGender((m) => (m === g ? null : g))}
                      className="flex w-full items-center justify-between py-3 text-sm uppercase tracking-[0.18em] text-foreground"
                    >
                      {g}
                      <ChevronDown size={14} className={`transition-transform ${mobileGender === g ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {mobileGender === g && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          {CATEGORY_TREE[g].map((sub) => (
                            <li key={sub}>
                              <Link
                                to="/shop"
                                search={{ gender: g, sub }}
                                onClick={() => { setOpen(false); setMobileGender(null); }}
                                className="block py-2 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-gold"
                              >
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gold">Menu</p>
              <ul className="space-y-1">
                {secondaryLinks.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-sm uppercase tracking-[0.18em] text-muted-foreground hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
