import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products, BRANDS, CATEGORY_TREE, type Gender } from "@/lib/products";

type ShopSearch = {
  gender?: Gender | "All";
  sub?: string;
  brand?: string;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const g = search.gender as string | undefined;
    const allowed: (Gender | "All")[] = ["All", "Men", "Women", "Kids"];
    return {
      gender: g && (allowed as string[]).includes(g) ? (g as Gender | "All") : "All",
      sub: typeof search.sub === "string" ? search.sub : undefined,
      brand: typeof search.brand === "string" ? search.brand : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Shop — LUXE FASHION" },
      { name: "description", content: "Browse the LUXE FASHION marketplace — filter by category, brand, size, color and price across Men, Women and Kids." },
      { property: "og:title", content: "Shop — LUXE FASHION" },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

type SortKey = "newest" | "popularity" | "rating" | "price-asc" | "price-desc";

const COLOR_HEX: Record<string, string> = {
  Black: "#0a0a0a", White: "#f5f5f0", Gray: "#8a8a8a", Navy: "#1a2540",
  Beige: "#c9b69a", Olive: "#6b6a3a", Burgundy: "#5a1a25", Gold: "#d4a857",
  Ivory: "#ece6d6", Blue: "#4a6da8",
};

function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const gender = search.gender ?? "All";
  const sub = search.sub ?? "All";
  const initialBrand = search.brand ?? "All";

  const [brand, setBrand] = useState<string>(initialBrand);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("popularity");
  const [priceMax, setPriceMax] = useState<number>(5000);
  const [sizeSel, setSizeSel] = useState<string[]>([]);
  const [colorSel, setColorSel] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))),
    []
  );
  const allColors = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.colors))),
    []
  );

  const subOptions = useMemo<string[]>(() => {
    if (gender === "All") {
      return Array.from(new Set(Object.values(CATEGORY_TREE).flat()));
    }
    return CATEGORY_TREE[gender as Gender];
  }, [gender]);

  const filtered = useMemo(() => {
    const query = q.toLowerCase().trim();
    let list = products.filter((p) => {
      if (gender !== "All" && p.gender !== gender) return false;
      if (sub !== "All" && p.subcategory !== sub) return false;
      if (brand !== "All" && p.brand !== brand) return false;
      if (p.price > priceMax) return false;
      if (sizeSel.length && !sizeSel.some((s) => p.sizes.includes(s))) return false;
      if (colorSel.length && !colorSel.some((c) => p.colors.includes(c))) return false;
      if (query) {
        const hay = `${p.brand} ${p.name} ${p.subcategory} ${p.gender}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (sort) {
      case "newest": list.sort((a, b) => b.createdAt - a.createdAt); break;
      case "popularity": list.sort((a, b) => b.popularity - a.popularity); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
    }
    return list;
  }, [gender, sub, brand, priceMax, sizeSel, colorSel, q, sort]);

  const setGender = (g: Gender | "All") => {
    navigate({ search: { gender: g, sub: undefined, brand: brand === "All" ? undefined : brand } });
  };
  const setSub = (s: string) => {
    navigate({ search: { gender, sub: s === "All" ? undefined : s, brand: brand === "All" ? undefined : brand } });
  };

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const activeCount =
    (gender !== "All" ? 1 : 0) +
    (sub !== "All" ? 1 : 0) +
    (brand !== "All" ? 1 : 0) +
    sizeSel.length +
    colorSel.length +
    (priceMax < 5000 ? 1 : 0);

  const clearAll = () => {
    setBrand("All"); setSizeSel([]); setColorSel([]); setPriceMax(5000); setQ("");
    navigate({ search: {} });
  };

  return (
    <div className="min-h-screen text-foreground">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pt-36 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">The Marketplace</p>
        <h1 className="mt-4 font-display text-5xl leading-tight lg:text-7xl">
          {gender === "All" ? "Shop all pieces" : `${gender}'s Edit`}
          {sub !== "All" && <span className="block text-3xl italic text-muted-foreground lg:text-4xl">{sub}</span>}
        </h1>

        {/* Gender chips */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {(["All", "Men", "Women", "Kids"] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGender(g)}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all ${
                gender === g ? "bg-gold text-background" : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Subcategory chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setSub("All")}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors ${
              sub === "All" ? "border border-gold text-gold" : "border border-border/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            All Categories
          </button>
          {subOptions.map((s) => (
            <button
              key={s}
              onClick={() => setSub(s)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                sub === s ? "border border-gold text-gold" : "border border-border/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-border/60 py-5">
          <button
            onClick={() => setFiltersOpen((o) => !o)}
            className="inline-flex items-center gap-2 border border-border px-4 py-2 text-[11px] uppercase tracking-[0.2em] hover:border-gold hover:text-gold lg:hidden"
          >
            <SlidersHorizontal size={14} /> Filters {activeCount > 0 && <span className="text-gold">({activeCount})</span>}
          </button>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search brand or product..."
            className="flex-1 min-w-[200px] border border-border bg-transparent px-4 py-2 text-sm outline-none transition-colors focus:border-gold"
          />
          <div className="flex items-center gap-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Sort</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="border border-border bg-background px-3 py-2 text-xs uppercase tracking-wider outline-none focus:border-gold"
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="rating">Rating</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
          <p className="ml-auto text-xs text-muted-foreground">
            {filtered.length} <span className="uppercase tracking-widest">results</span>
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sidebar filters */}
          <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
            <div className="sticky top-28 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl">Filters</h2>
                {activeCount > 0 && (
                  <button onClick={clearAll} className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-gold hover:underline">
                    <X size={12} /> Clear
                  </button>
                )}
              </div>

              {/* Brand */}
              <div>
                <h3 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-gold">Shop By Brand</h3>
                <ul className="space-y-1.5">
                  <li>
                    <button
                      onClick={() => setBrand("All")}
                      className={`text-sm transition-colors ${brand === "All" ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      All Brands
                    </button>
                  </li>
                  {BRANDS.map((b) => (
                    <li key={b}>
                      <button
                        onClick={() => setBrand(b)}
                        className={`text-sm transition-colors ${brand === b ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        {b}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div>
                <h3 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-gold">Price</h3>
                <input
                  type="range"
                  min={20}
                  max={5000}
                  step={20}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[var(--gold)]"
                />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>$0</span>
                  <span className="text-foreground">Up to ${priceMax.toLocaleString()}</span>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-gold">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggle(sizeSel, s, setSizeSel)}
                      className={`min-w-[44px] border px-2 py-1.5 text-[11px] tracking-wider transition-colors ${
                        sizeSel.includes(s) ? "border-gold bg-gold text-background" : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-gold">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {allColors.map((c) => {
                    const active = colorSel.includes(c);
                    return (
                      <button
                        key={c}
                        title={c}
                        onClick={() => toggle(colorSel, c, setColorSel)}
                        className={`h-7 w-7 rounded-full border-2 transition-all ${active ? "border-gold scale-110" : "border-border/60 hover:border-gold/60"}`}
                        style={{ background: COLOR_HEX[c] ?? "#888" }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-32 text-center"
              >
                <p className="font-display text-3xl">No pieces match</p>
                <p className="max-w-sm text-sm text-muted-foreground">Try adjusting your filters or browse the full edit.</p>
                <button onClick={clearAll} className="mt-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-background">
                  Reset filters
                </button>
              </motion.div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
            <div className="mt-10 text-center text-xs text-muted-foreground">
              <Link to="/shop" className="hover:text-gold">Need help finding something? Contact our concierge →</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
