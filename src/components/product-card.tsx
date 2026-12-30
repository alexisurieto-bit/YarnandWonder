import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useState } from "react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatPrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-card">
        <button
          type="button"
          className="block w-full cursor-pointer overflow-hidden text-left"
          onClick={() => setDetailsOpen(true)}
          aria-label={`View ${product.name} details`}
        >
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </button>
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-end transition-opacity">
          <span className="bg-background/95 px-4 py-2 text-xs font-semibold shadow-sm">View details</span>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-1 pt-5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{product.category}</p>
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mt-1.5 flex cursor-pointer items-center gap-1.5 text-left font-display text-2xl leading-tight hover:underline hover:underline-offset-4"
          >
            {product.name}<ArrowUpRight className="size-4 shrink-0" />
          </button>
          <p className="mt-2 text-sm font-medium">{formatPrice(product.price)}</p>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="mt-2 rounded-full bg-transparent"
          onClick={() => addItem(product.id)}
          aria-label={`Add ${product.name} to bag`}
        >
          <Plus className="size-4" />
        </Button>
      </div>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto rounded-[1.75rem] bg-cream p-0">
          <div className="grid md:grid-cols-2">
            <img src={product.image} alt={product.alt} className="h-full max-h-[420px] w-full object-cover md:max-h-none" />
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <DialogHeader className="text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">{product.category}</p>
                <DialogTitle className="mt-2 font-display text-4xl font-medium leading-tight">{product.name}</DialogTitle>
                <DialogDescription className="pt-3 text-base leading-7">{product.description}</DialogDescription>
              </DialogHeader>
              <p className="mt-5 font-display text-2xl">{formatPrice(product.price)}</p>
              <ul className="mt-6 space-y-3">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3 text-sm">
                    <Check className="size-4 shrink-0" /> {detail}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-l-2 border-primary/30 pl-4 text-sm italic leading-6 text-muted-foreground">{product.note}</p>
              <Button
                size="lg"
                className="mt-8 h-12 rounded-full"
                onClick={() => {
                  setDetailsOpen(false);
                  addItem(product.id);
                }}
              >
                Add to bag <Plus className="size-4" />
              </Button>
              <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">No payment now. Your bag becomes an order request.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
