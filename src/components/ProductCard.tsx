import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { discountPercent, type Product } from "@/lib/products";

const COLOR_HEX: Record<string, string> = {
  Black: "#0a0a0a",
  White: "#f5f5f0",
  Gray: "#8a8a8a",
  Navy: "#1a2540",
  Beige: "#c9b69a",
  Olive: "#6b6a3a",
  Burgundy: "#5a1a25",
  Gold: "#d4a857",
  Ivory: "#ece6d6",
  Blue: "#4a6da8",
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const discount = discountPercent(product);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden border border-border/60 bg-card/40 backdrop-blur-sm"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-60" />

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.badge && (
            <span className="bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-background">
              {product.badge}
            </span>
          )}
          {discount !== null && (
            <span className="bg-destructive px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-destructive-foreground">
              -{discount}%
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100">
          <button aria-label="Wishlist" className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-colors hover:bg-gold hover:text-background">
            <Heart size={14} />
          </button>
          <button aria-label="Quick view" className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-colors hover:bg-gold hover:text-background">
            <Eye size={14} />
          </button>
        </div>

        <button
          disabled={!product.inStock}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 bg-gold py-3 text-xs font-semibold uppercase tracking-[0.2em] text-background opacity-0 transition-all duration-500 group-hover:opacity-100 disabled:bg-muted disabled:text-muted-foreground"
        >
          <ShoppingBag size={14} /> {product.inStock ? "Add to Cart" : "Sold Out"}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">{product.brand}</p>
          <span
            className={`text-[10px] uppercase tracking-[0.2em] ${product.inStock ? "text-emerald-400" : "text-destructive"}`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <h3 className="font-display text-xl leading-tight text-foreground">{product.name}</h3>
        <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          {product.gender} &rsaquo; {product.subcategory}
        </p>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-gold text-gold" />
            <span className="text-foreground">{product.rating.toFixed(1)}</span>
          </div>
          <span>· {product.reviews} reviews</span>
        </div>

        <div className="flex flex-wrap gap-1 pt-1">
          {product.sizes.slice(0, 6).map((s) => (
            <span key={s} className="border border-border px-2 py-0.5 text-[10px] tracking-wider text-muted-foreground">
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.map((c) => (
            <span
              key={c}
              title={c}
              className="h-4 w-4 rounded-full border border-border/80"
              style={{ background: COLOR_HEX[c] ?? "#888" }}
            />
          ))}
        </div>

        <div className="mt-2 flex items-baseline gap-2 border-t border-border/60 pt-3">
          <p className="text-lg font-semibold text-foreground">${product.price.toLocaleString()}</p>
          {product.originalPrice && (
            <p className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toLocaleString()}
            </p>
          )}
          {discount !== null && (
            <p className="ml-auto text-xs font-semibold text-emerald-400">Save {discount}%</p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
