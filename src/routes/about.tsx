import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import makingProcess from "@/assets/making-process.asset.json";
import mabelBunny from "@/assets/mabel-bunny.asset.json";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ivie | Yarn & Wonder Crochet" },
      { name: "description", content: "Discover Yarn & Wonder by Ivie: a crochet collection and an invitation to explore colour, learn a stitch and make something of your own." },
      { property: "og:title", content: "About Ivie | Yarn & Wonder Crochet" },
      { property: "og:description", content: "Meet the crochet collection behind Yarn & Wonder and find a little encouragement to start creating." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <section className="bg-rose">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">About Ivie / Yarn & Wonder</p>
            <h1 className="mt-6 max-w-xl font-display text-5xl leading-[1.04] tracking-tight sm:text-7xl">A hook. Some yarn.<br /><span className="font-light italic">A place to begin.</span></h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">Yarn & Wonder by Ivie is a crochet collection built around colour, texture and the possibilities of a simple stitch.</p>
          </div>
          <figure className="mx-auto w-full max-w-xl bg-cream p-4">
            <img src={makingProcess.url} alt="A crochet hook and rose yarn forming a floral square" width={1024} height={768} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="pt-4 text-xs text-muted-foreground">A crochet study / One square at a time</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-28">
          <SectionHeading eyebrow="An invitation to create" title="You don’t have to know what it will become." />
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>Picture a length of yarn on the table. Nothing remarkable yet. Pull one loop through another and there’s a chain. Work back along it and a row appears. Before long, the thing you couldn’t quite picture is something you can hold.</p>
            <p>The first attempt may curl at the edges. You may count the stitches twice, undo a row and start again. None of that means you’re not creative. It means you’re learning what your hands can do.</p>
            <p>That’s the invitation behind Yarn & Wonder: look closely, try a colour you like, and leave room for the unexpected. You can enjoy someone else’s work and still be curious about making your own.</p>
            <p className="border-l border-primary/40 pl-5 font-display text-2xl text-foreground">Start with one stitch. The next one is easier to imagine.</p>
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <SectionHeading eyebrow="Look a little closer" title="Three things worth noticing" />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              { number: "01", title: "The colour", text: "Rose beside cream. Blue beside sage. A small change in yarn can make a familiar pattern feel different." },
              { number: "02", title: "The structure", text: "A square can become a bag or a cushion. Repetition is useful: it gives you a pattern to build on." },
              { number: "03", title: "The finishing", text: "A border, a handle, a fringe. The last few details often decide how a piece will be used." },
            ].map((item) => (
              <div key={item.number} className="border-t border-primary/30 pt-6">
                <span className="text-xs text-muted-foreground">{item.number}</span>
                <h2 className="mt-4 font-display text-3xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-5 py-16 sm:px-8 md:flex-row lg:px-12 lg:py-20">
          <img src={mabelBunny.url} alt="A cream crochet bunny with a rose bow" loading="lazy" width={1024} height={1024} className="aspect-square w-full max-w-xs object-cover md:w-64" />
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">See what a few loops can become.</h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">Browse the bags, blankets and toys, or ask Ivie about a piece you have in mind.</p>
            <Button asChild className="mt-7 rounded-none"><Link to="/creations">Browse the collection <ArrowUpRight /></Link></Button>
          </div>
        </div>
      </section>
    </main>
  );
}
