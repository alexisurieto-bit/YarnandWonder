import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MessageCircle, PackageCheck, ShoppingBag } from "lucide-react";
import { z } from "zod";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { productCategories, products } from "@/data/products";

export const Route = createFileRoute("/creations")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Crochet Bags, Blankets & Toys | Yarn & Wonder" },
      { name: "description", content: "Browse Ivie’s crocheted totes, blankets, toys, hats, cushions and scarves, then send an order request." },
      { property: "og:title", content: "Crochet Bags, Blankets & Toys | Yarn & Wonder" },
      { property: "og:description", content: "Browse crochet tote bags, blankets, cushions, hats, scarves and toys. Send an order request to Ivie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreationsPage,
});

function CreationsPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/creations" });
  const activeCategory = productCategories.includes(category as (typeof productCategories)[number])
    ? (category as (typeof productCategories)[number])
    : "All";
  const visibleProducts = activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);

  return (
    <main>
      <section className="bg-blue">
        <div className="mx-auto max-w-[1100px] px-5 py-16 text-center sm:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">My Crochet Creations</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">Crochet bags, blankets<br /><span className="font-light italic">& more.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-muted-foreground">Select a piece to see its details. Add it to your bag when you’re ready to send an order request.</p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filter creations by category">
              {productCategories.map((item) => (
                <Button
                  key={item}
                  variant={activeCategory === item ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  aria-pressed={activeCategory === item}
                  onClick={() => navigate({ to: ".", search: { category: item === "All" ? undefined : item } })}
                >
                  {item}
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "creation" : "creations"}</p>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="From bag to order" title="How ordering works" align="center" description="No payment is taken here. Ivie confirms your request and arranges payment with you." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: ShoppingBag, number: "01", title: "Choose your pieces", text: "Add pieces to your bag and choose how many you need." },
              { icon: MessageCircle, number: "02", title: "Send your request", text: "Share your contact details and any colour, size or gift notes." },
              { icon: PackageCheck, number: "03", title: "Confirm with Ivie", text: "Ivie will contact you to confirm availability, final details and payment personally." },
            ].map((item) => (
              <div key={item.number} className="relative border-t border-primary/30 p-7">
                <span className="absolute right-6 top-5 font-display text-4xl italic text-primary/20">{item.number}</span>
                <item.icon className="size-6" />
                <h2 className="mt-6 font-display text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
