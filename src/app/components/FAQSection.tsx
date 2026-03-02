import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { useLanguage } from "../contexts/LanguageContext";

export function FAQSection() {
  const { t } = useLanguage();
  const faqs = [
    {
      question: "faq.q1",
      answer: "faq.a1"
    },
    {
      question: "faq.q2",
      answer: "faq.a2"
    },
    {
      question: "faq.q3",
      answer: "faq.a3"
    },
    {
      question: "faq.q4",
      answer: "faq.a4"
    },
    {
      question: "faq.q5",
      answer: "faq.a5"
    },
    {
      question: "faq.q6",
      answer: "faq.a6"
    },
    {
      question: "faq.q7",
      answer: "faq.a7"
    },
    {
      question: "faq.q8",
      answer: "faq.a8"
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {t('faq.title')}
          </h2>
          <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('faq.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#F7F9FB] rounded-xl border border-[#1E6FA9]/10 px-6 data-[state=open]:border-[#1E6FA9]/30 transition-all duration-300"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-[#0F1C24]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t(faq.question)}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {t(faq.answer)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
}
