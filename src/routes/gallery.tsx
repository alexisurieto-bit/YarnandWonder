import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import bloomTote from "@/assets/bloom-tote.asset.json";
import cloudBlanket from "@/assets/cloud-blanket.asset.json";
import hero from "@/assets/hero.asset.json";
import mabelBunny from "@/assets/mabel-bunny.asset.json";
import makingProcess from "@/assets/making-process.asset.json";
import roseCushion from "@/assets/rose-cushion.asset.json";
import sageHat from "@/assets/sage-hat.asset.json";
import skyScarf from "@/assets/sky-scarf.asset.json";
import { GalleryGrid } from "@/components/gallery-grid";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Crochet Gallery | Yarn & Wonder" },
      { name: "description", content: "A closer look at Ivie’s crochet stitches, soft colour palettes, handmade pieces and creative process." },
      { property: "og:title", content: "Crochet Gallery | Yarn & Wonder" },
      { property: "og:description", content: "Explore the textures and tiny details behind Yarn & Wonder by Ivie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

const galleryImages = [
  { src: hero.url, alt: "Crocheted blanket, bunny and tote arranged on a cream chair", title: "A cozy corner" },
  { src: bloomTote.url, alt: "Dusty rose floral crochet tote", title: "Bloom Tote" },
  { src: makingProcess.url, alt: "Hands crocheting a rose floral square", title: "In the making" },
  { src: mabelBunny.url, alt: "Cream crochet bunny with long ears", title: "Mabel Bunny" },
  { src: sageHat.url, alt: "Sage green scalloped crochet hat", title: "Sage Sunhat" },
  { src: cloudBlanket.url, alt: "Soft blue and cream crochet baby blanket", title: "Cloud Blanket" },
  { src: roseCushion.url, alt: "Rose and cream floral crochet cushion", title: "Rose Garden Cushion" },
  { src: skyScarf.url, alt: "Soft blue crochet scarf with cream stripes", title: "Sky Scarf" },
];

function GalleryPage() {
  return (
    <main>
      <section className="bg-blue">
        <div className="mx-auto max-w-[1000px] px-5 py-16 text-center sm:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Gallery</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">A study in<br /><span className="font-light italic">stitches & colour.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-muted-foreground">Floral squares, scalloped edges and colour combinations from the sample collection. Select an image to enlarge it.</p>
        </div>
      </section>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
      <section className="bg-rose">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-7 px-5 py-16 text-center sm:px-8 md:flex-row md:text-left">
          <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Found a favourite?</p><h2 className="mt-3 font-display text-4xl">Find it in the collection.</h2></div>
          <Button asChild className="shrink-0 rounded-full"><Link to="/creations">Browse creations <ArrowRight /></Link></Button>
        </div>
      </section>
    </main>
  );
}
