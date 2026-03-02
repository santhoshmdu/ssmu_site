import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export function FAQSection() {
  const faqs = [
    {
      question: "What areas in Chennai do you serve?",
      answer: "We provide home healthcare services across all major localities in Chennai including Adyar, T Nagar, Anna Nagar, Velachery, Tambaram, OMR, Porur, and many more. Contact us to check if we serve your specific area."
    },
    {
      question: "Are your caregivers certified and verified?",
      answer: "Yes, absolutely. All our healthcare professionals are fully certified, background-verified, and have extensive experience in their respective fields. We maintain the highest standards of professional excellence."
    },
    {
      question: "How quickly can you arrange for care services?",
      answer: "For regular care services, we can typically arrange a caregiver within 24-48 hours. For emergency situations, we have 24/7 support and can arrange immediate assistance based on availability."
    },
    {
      question: "What is included in your home nursing service?",
      answer: "Our home nursing services include medication management, vital signs monitoring, wound care, injections, catheter care, IV therapy, and coordination with your doctors. Each care plan is customized to your specific needs."
    },
    {
      question: "Can family members track the care being provided?",
      answer: "Yes! Through our care tracking platform, family members receive regular updates, can view visit schedules, monitor health vitals, and communicate directly with the care team."
    },
    {
      question: "What are your pricing and payment options?",
      answer: "Our pricing varies based on the type of service, duration, and specific care requirements. We offer transparent pricing with no hidden costs. Payment can be made through multiple options including online transfer, cards, and UPI. Contact us for a detailed quote."
    },
    {
      question: "Do you provide equipment for ICU setup at home?",
      answer: "Yes, we provide all necessary medical equipment for home ICU setup including ventilators, monitors, oxygen concentrators, and other critical care equipment along with 24/7 trained staff."
    },
    {
      question: "How do I book a service?",
      answer: "You can book through our website using the booking wizard, call our 24/7 support line, or request a callback. Our care advisors will guide you through the process and answer all your questions."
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
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            Everything you need to know about our services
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
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
}
