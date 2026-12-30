import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import bloomTote from "@/assets/bloom-tote.asset.json";
import cloudBlanket from "@/assets/cloud-blanket.asset.json";
import makingProcess from "@/assets/making-process.asset.json";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Handmade Crochet Bags & Home Pieces | Yarn & Wonder by Ivie" },
      { name: "description", content: "Browse crochet tote bags, blankets, cushions and toys at Yarn & Wonder by Ivie. Choose a piece and send an order request; no online payment." },
      { property: "og:title", content: "Yarn & Wonder by Ivie | Handmade Crochet" },
      { property: "og:description", content: "Crochet bags, home pieces and gifts. Browse the collection and request your favourites from Ivie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <section className="overflow-hidden bg-cream">
        <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-9 sm:px-8 lg:px-12 lg:pb-20">
          <div className="mb-10 flex items-center justify-between border-b border-dashed pb-4 text-[10px] font-medium uppercase tracking-[0.18em] sm:text-xs">
            <p>A crochet collection by Ivie</p><p className="text-muted-foreground">Yarn, colour & a crochet hook</p>
          </div>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            <div className="relative z-10">
              <p className="mb-6 font-display text-xl italic text-muted-foreground">Something made by hand.</p>
              <h1 className="font-display text-[clamp(3.7rem,7.4vw,7rem)] font-normal leading-[0.98] tracking-[-0.055em]">Crochet for<br />the <span className="italic">everyday.</span></h1>
              <p className="mt-7 max-w-sm text-base leading-7 text-muted-foreground">A floral tote for your errands. A blanket for the sofa. Find your next crochet bag, home piece or gift here.</p>
              <Button asChild size="lg" className="mt-8 h-13 rounded-none px-7"><Link to="/creations">Browse crochet creations <ArrowUpRight /></Link></Button>
              <p className="mt-4 text-xs text-muted-foreground">Choose a piece. Send a request. Arrange payment with Ivie.</p>
              <Link to="/about" className="mt-10 inline-flex items-center gap-3 border-b border-primary/40 pb-1 text-sm">Meet the maker <ArrowRight className="size-4" /></Link>
            </div>
            <div className="relative grid grid-cols-[1fr_0.48fr] items-end gap-3 pb-8 sm:gap-5 lg:pt-7">
              <figure className="relative bg-rose p-3 sm:p-4">
                <img src={bloomTote.url} alt="Rose and cream granny-square crochet tote bag" width={1024} height={1024} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
                <figcaption className="flex items-center justify-between gap-3 pt-4 text-xs"><span className="font-display text-lg">The Bloom Tote</span><span className="text-muted-foreground">01 / Accessories</span></figcaption>
              </figure>
              <figure className="relative -mb-8 bg-blue p-2 sm:p-3">
                <img src={cloudBlanket.url} alt="Blue and cream crochet blanket with a scalloped edge" width={1024} height={1024} className="aspect-[3/4] w-full object-cover" />
                <figcaption className="pt-3 font-display text-sm italic sm:text-lg">Soft blue stitches.</figcaption>
              </figure>
              <span className="absolute -top-1 right-3 border border-dashed border-primary/50 bg-sage px-4 py-2 font-display text-lg italic sm:right-6 lg:top-0">The stitch edit</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-8 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr] lg:px-12">
          <p className="flex items-center gap-4 font-display text-2xl italic"><ArrowDown className="size-5" /> A few things to start with</p>
          <p className="border-l border-primary/25 pl-5 text-sm leading-6">Explore bags, blankets, toys<br />and pieces for your home.</p>
          <p className="border-l border-primary/25 pl-5 text-sm leading-6">No online checkout.<br />Your bag becomes a request.</p>
        </div>
      </section>

      <section className="bg-blue">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="01 / The collection" title="Bags, blankets & a bunny" description="Start with a floral crochet tote, a scalloped blanket or a floppy-eared friend." />
            <Link to="/creations" className="inline-flex w-fit shrink-0 items-center gap-3 border-b pb-2 text-sm">View the whole collection <ArrowUpRight className="size-4" /></Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="bg-rose">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-24">
          <figure className="bg-cream p-3 sm:p-5">
            <img src={makingProcess.url} alt="A hook working through a rose crochet square" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="flex justify-between pt-4 text-xs text-muted-foreground"><span>Colour study / Rose & cream</span><span>Granny-square detail</span></figcaption>
          </figure>
          <div className="lg:pl-10">
            <SectionHeading eyebrow="02 / A closer look" title="It starts with a square." description="Repeated squares, joined edges and a change of colour. Take a closer look at the patterns behind the collection." />
            <Link to="/journey" className="mt-7 inline-flex items-center gap-3 border-b border-primary/40 pb-2 text-sm">My creative journey <ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr] lg:px-12 lg:py-20">
          <div><p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">03 / Your idea</p><h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">A different colour?<br /><span className="italic">Let’s talk.</span></h2></div>
          <div className="md:pt-8"><p className="max-w-md leading-7 text-muted-foreground">Tell Ivie which piece you’re interested in, the colours you have in mind and any sizing questions.</p><Button asChild variant="outline" className="mt-6 h-12 rounded-none bg-transparent px-6"><Link to="/contact">Contact Ivie <ArrowUpRight /></Link></Button></div>
        </div>
      </section>
    </main>
  );
}
