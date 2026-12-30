import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import makingProcess from "@/assets/making-process.asset.json";
import roseCushion from "@/assets/rose-cushion.asset.json";
import skyScarf from "@/assets/sky-scarf.asset.json";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "My Creative Journey | Yarn & Wonder" },
      { name: "description", content: "A creative reflection on learning crochet: starting a chain, working a row, experimenting with colour and finding a reason to keep making." },
      { property: "og:title", content: "My Creative Journey | Yarn & Wonder" },
      { property: "og:description", content: "An invitation to learn, experiment and turn a strand of yarn into something you can use." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JourneyPage,
});

const chapters = [
  { number: "01", title: "Begin before you feel ready", text: "Choose a colour you want to work with. Make a chain. It may be too tight or a little uneven, but it is a start you can see and touch. You don’t need a finished idea to take the first step." },
  { number: "02", title: "Let the wonky row teach you", text: "A missed stitch leaves a gap. An extra one changes the shape. Look back, count, undo a little. The yarn is still there, ready for another attempt. Starting again is part of making, not the opposite of it." },
  { number: "03", title: "Change one thing", text: "Keep the pattern and swap the colour. Add a cream border to a rose square. Try blue where you used sage. Experimenting doesn’t have to mean beginning from scratch; sometimes one choice changes the whole piece." },
  { number: "04", title: "Give it a life beyond the table", text: "Join the squares into a bag. Finish the blanket’s edge. There’s a particular satisfaction in using something that used to be only an idea. And once you’ve made one thing, the next possibility is harder to ignore." },
];

function JourneyPage() {
  return (
    <main>
      <section className="bg-rose">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">My Creative Journey</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">One stitch led<br />to <span className="font-light italic">another.</span></h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">An invitation to start, try again and discover what you can make. Not a perfect path—just a next stitch.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={makingProcess.url} alt="A rose crochet square taking shape" fetchPriority="high" className="col-span-2 aspect-[4/3] object-cover" />
            <img src={roseCushion.url} alt="A finished rose crochet cushion" loading="lazy" className="aspect-square object-cover" />
            <img src={skyScarf.url} alt="A finished soft blue crochet scarf" loading="lazy" className="aspect-square object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <SectionHeading eyebrow="A reflection on making" title="Four reasons to keep going" align="center" />
          <div className="relative mt-12 space-y-0">
            {chapters.map((chapter) => (
              <article key={chapter.number} className="grid gap-5 border-t border-primary/25 py-8 sm:grid-cols-[100px_1fr] sm:gap-12">
                <span className="font-display text-5xl italic text-muted-foreground">{chapter.number}</span>
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl">{chapter.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{chapter.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-24">
          <p className="font-display text-3xl leading-snug sm:text-5xl">What would you make if the first attempt didn’t have to be perfect?</p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">A question to take with you</p>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-7 px-5 py-16 text-center sm:px-8 md:flex-row md:text-left">
          <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">The next chapter</p><h2 className="mt-3 font-display text-4xl">An idea worth trying?</h2></div>
          <Button asChild className="shrink-0 rounded-full"><Link to="/contact">Share your idea <ArrowRight /></Link></Button>
        </div>
      </section>
    </main>
  );
}
