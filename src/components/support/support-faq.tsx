import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { SUPPORT_FAQS as faqs } from "@/data/support-faqs";

export function SupportFaq() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
          Help Center
        </div>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Answers at a Glance
        </h2>
        <p className="mt-4 text-muted-foreground">
          Select any question to read the full answer.
        </p>
      </div>

      <Accordion className="mt-12 rounded-2xl border border-border/60 bg-card/40 px-6">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger className="text-base">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Don&apos;t see your question?{" "}
        <a href="#contact" className="text-primary underline underline-offset-4 hover:text-primary/80">
          Contact us directly
        </a>
        .
      </p>
    </section>
  );
}
