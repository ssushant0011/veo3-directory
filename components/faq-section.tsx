
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getTranslations } from 'next-intl/server';

interface FAQ {
  question: string;
  answer: string;
}

export default async function FAQSection() {
  const t = await getTranslations('faq');
  const faqs = t.raw("items") as FAQ[];

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10 max-w-4xl mx-auto">
          <h2 className="font-noto-serif text-3xl font-bold">{t("title")}</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            {t("description")}
          </p>
        </div>
        
        <div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-noto-serif text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}