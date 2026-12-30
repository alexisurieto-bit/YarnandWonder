import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle, ShoppingBag } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ivie | Yarn & Wonder" },
      { name: "description", content: "Ask Ivie about crochet pieces, colour ideas, sizing or an order request through Yarn & Wonder." },
      { property: "og:title", content: "Contact Ivie | Yarn & Wonder" },
      { property: "og:description", content: "Have a question or a handmade idea? Send a note directly to Yarn & Wonder." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <section className="bg-sage">
        <div className="mx-auto max-w-[1000px] px-5 py-16 text-center sm:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Contact</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">Have a piece<br /><span className="font-light italic">in mind?</span></h1>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-muted-foreground">Ask about an item, a different colour or the size you need. Use the form below to contact Ivie.</p>
        </div>
      </section>

      <section className="bg-rose">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-24">
          <div>
            <SectionHeading eyebrow="Send a note" title="What can Ivie help you with?" description="Choose a starting point, or simply write whatever is on your mind in the form." />
            <div className="mt-9 space-y-4">
              {[
                { icon: ShoppingBag, title: "An order request", text: "Ask about pieces already in your bag or something from the collection." },
                { icon: Heart, title: "A custom idea", text: "Share a colour palette, size or gift idea you’d like to discuss." },
                { icon: MessageCircle, title: "Materials & care", text: "Ask about materials, care, item details or the handmade process." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 border-b border-primary/20 py-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream"><item.icon className="size-4" /></span>
                  <div><h2 className="font-display text-xl">{item.title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p></div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="bg-blue">
        <div className="mx-auto max-w-[900px] px-5 py-20 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Good to know" title="A few common questions" align="center" />
          <Accordion type="single" collapsible className="mt-10 rounded-[1.5rem] bg-cream px-6 sm:px-8">
            <AccordionItem value="payment"><AccordionTrigger className="py-6 font-display text-xl">Do I pay when I send an order request?</AccordionTrigger><AccordionContent className="pb-6 leading-7 text-muted-foreground">No. The website does not take payment. Ivie will contact you to confirm availability, details and how to arrange payment personally.</AccordionContent></AccordionItem>
            <AccordionItem value="colours"><AccordionTrigger className="py-6 font-display text-xl">Can I ask about different colours or sizing?</AccordionTrigger><AccordionContent className="pb-6 leading-7 text-muted-foreground">Yes. Add your preferences to the order notes, or use the contact form to discuss an idea before requesting a piece.</AccordionContent></AccordionItem>
            <AccordionItem value="unique"><AccordionTrigger className="py-6 font-display text-xl">Will my piece look exactly like the photograph?</AccordionTrigger><AccordionContent className="pb-6 leading-7 text-muted-foreground">Ask Ivie to confirm the design, yarn and colour before ordering. The images currently show sample designs; exact details should be agreed with Ivie.</AccordionContent></AccordionItem>
            <AccordionItem value="care"><AccordionTrigger className="py-6 font-display text-xl">How should I care for a crochet piece?</AccordionTrigger><AccordionContent className="pb-6 leading-7 text-muted-foreground">Care depends on the yarn used for each item. Confirm the specific care details with Ivie when discussing your request.</AccordionContent></AccordionItem>
          </Accordion>
        </div>
      </section>
    </main>
  );
}
