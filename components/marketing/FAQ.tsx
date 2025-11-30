import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does company formation take?",
    answer:
      "Typically, company formation takes 5-10 business days depending on the state. We handle all paperwork and keep you updated throughout the process. Some states offer expedited processing for an additional fee.",
  },
  {
    question: "Do I need to be a US citizen to form a company?",
    answer:
      "No, you do not need to be a US citizen to form a US company. International entrepreneurs can form LLCs, C-Corps, or S-Corps. However, S-Corps have restrictions on foreign ownership.",
  },
  {
    question: "What is a registered agent and do I need one?",
    answer:
      "A registered agent is a person or company designated to receive legal documents on behalf of your business. Most states require a registered agent with a physical address in that state. We provide registered agent services as part of our packages.",
  },
  {
    question: "Can you help with visa applications?",
    answer:
      "Yes! We work with experienced immigration attorneys to help with E-2, L-1, O-1, EB-5, and other visa types. Our platform includes document management, timeline tracking, and direct communication with your assigned attorney.",
  },
  {
    question: "What IT services do you provide?",
    answer:
      "We offer complete IT infrastructure setup including cloud services (AWS, Azure, GCP), Google Workspace or Microsoft 365 setup, cybersecurity, VPN configuration, backup solutions, and 24/7 monitoring and support.",
  },
  {
    question: "What happens after my company is formed?",
    answer:
      "After formation, we help with ongoing compliance including annual reports, tax filings, and maintaining good standing. Our Enterprise package includes ongoing compliance management and dedicated support.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our services
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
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

