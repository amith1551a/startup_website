import { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Business Platform",
  description: "Find answers to common questions about company formation, immigration services, IT support, and more.",
  openGraph: {
    title: "Frequently Asked Questions | Business Platform",
    description: "Find answers to common questions about our services.",
    type: "website",
  },
};

const faqCategories = [
  {
    category: "General",
    questions: [
      {
        question: "What services do you offer?",
        answer:
          "We offer comprehensive services for international entrepreneurs including US company formation (LLC, C-Corp, S-Corp), immigration and visa support, IT infrastructure setup, and ongoing compliance management. Our platform provides everything you need to launch and run your US business.",
      },
      {
        question: "Do I need to be a US citizen to use your services?",
        answer:
          "No, you do not need to be a US citizen. Our services are specifically designed for international entrepreneurs who want to establish a US business presence. We help clients from all over the world form US companies and navigate the immigration process.",
      },
      {
        question: "How long does the process take?",
        answer:
          "Company formation typically takes 5-10 business days depending on the state. Immigration processes vary by visa type but can take several months. IT infrastructure setup can be completed in 1-2 weeks. We provide detailed timelines for each service and keep you updated throughout the process.",
      },
      {
        question: "What makes you different from other services?",
        answer:
          "We're the only platform that combines company formation, immigration services, IT support, and ongoing compliance in one place. Our integrated approach means you don't have to coordinate with multiple vendors. Plus, we provide expert support and a user-friendly platform to track everything in real-time.",
      },
    ],
  },
  {
    category: "Company Formation",
    questions: [
      {
        question: "Which state should I form my company in?",
        answer:
          "The best state depends on your specific situation. Delaware is popular for corporations due to favorable corporate laws. Wyoming and Nevada offer privacy and tax benefits. We provide personalized guidance based on your business needs, tax situation, and long-term goals.",
      },
      {
        question: "What's the difference between LLC, C-Corp, and S-Corp?",
        answer:
          "LLCs offer flexibility and pass-through taxation. C-Corps allow unlimited shareholders and are ideal for raising capital. S-Corps provide pass-through taxation but have restrictions (100 shareholders max, US citizens/residents only). We'll help you choose the right structure for your business goals.",
      },
      {
        question: "Do I need a registered agent?",
        answer:
          "Yes, most states require a registered agent with a physical address in that state. The registered agent receives legal documents on behalf of your company. We provide registered agent services as part of our Professional and Enterprise packages.",
      },
      {
        question: "What is an EIN and do I need one?",
        answer:
          "An EIN (Employer Identification Number) is a federal tax ID number for your business, similar to a Social Security Number for individuals. You'll need an EIN to open a US bank account, hire employees, and file taxes. We handle the EIN application process for you.",
      },
    ],
  },
  {
    category: "Immigration",
    questions: [
      {
        question: "What visa types do you support?",
        answer:
          "We support E-2 (Treaty Investor), L-1 (Intracompany Transfer), O-1 (Extraordinary Ability), EB-5 (Investor Visa), H-1B (Specialty Occupation), and Green Card applications. Our immigration attorneys specialize in entrepreneur and investor visas.",
      },
      {
        question: "How do I know which visa I'm eligible for?",
        answer:
          "We offer free eligibility assessments as part of our consultation. Our attorneys review your background, business plans, investment amount, and other factors to recommend the best visa option for your situation.",
      },
      {
        question: "How long does the visa process take?",
        answer:
          "Processing times vary significantly by visa type. E-2 visas can take 2-4 months, L-1 visas 4-6 months, O-1 visas 2-3 months, and EB-5 visas can take 2+ years. We provide detailed timelines and keep you updated throughout the process.",
      },
      {
        question: "Can you help with visa renewals?",
        answer:
          "Yes, we assist with visa renewals and extensions. Our platform tracks important dates and deadlines, and we'll help you prepare and file renewal applications well in advance.",
      },
    ],
  },
  {
    category: "IT Services",
    questions: [
      {
        question: "What IT services do you provide?",
        answer:
          "We provide complete IT infrastructure setup including cloud services (AWS, Azure, GCP), Google Workspace or Microsoft 365 setup, cybersecurity configuration, VPN setup, backup solutions, and 24/7 monitoring and support.",
      },
      {
        question: "How quickly can you set up my IT infrastructure?",
        answer:
          "Basic cloud infrastructure can be set up in 1-2 weeks. More complex setups with multiple services may take 2-4 weeks. We work with you to understand your needs and provide a detailed timeline before starting.",
      },
      {
        question: "Do you provide ongoing IT support?",
        answer:
          "Yes, our Enterprise package includes 24/7 IT support, monitoring, and maintenance. We handle updates, security patches, troubleshooting, and ensure your systems run smoothly so you can focus on your business.",
      },
      {
        question: "Which cloud provider should I use?",
        answer:
          "The best provider depends on your specific needs. AWS is popular for scalability, Azure integrates well with Microsoft services, and GCP offers strong data analytics. We'll help you choose based on your requirements and budget.",
      },
    ],
  },
  {
    category: "Pricing & Packages",
    questions: [
      {
        question: "What's included in each package?",
        answer:
          "Starter includes basic LLC formation and EIN. Professional adds C-Corp/S-Corp options, registered agent service, and extended support. Enterprise includes everything plus ongoing compliance, IT infrastructure, and dedicated account management. See our packages page for full details.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No hidden fees. Our packages include state filing fees. Some states have additional fees for expedited processing, which we'll discuss upfront. All costs are transparent and disclosed before you commit.",
      },
      {
        question: "Can I upgrade my package later?",
        answer:
          "Yes, you can upgrade your package at any time. We'll prorate the cost and add the additional services to your account. Contact our support team to discuss upgrades.",
      },
      {
        question: "Do you offer refunds?",
        answer:
          "We offer refunds for services not yet started. Once we begin processing your application, refunds are handled on a case-by-case basis. We're committed to your satisfaction and will work with you to resolve any issues.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Frequently Asked Questions
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find answers to common questions about our services, processes, and
          packages.
        </p>
      </div>

      {/* FAQ Sections */}
      <div className="max-w-4xl mx-auto space-y-12">
        {faqCategories.map((category, catIdx) => (
          <div key={catIdx}>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              {category.category}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {category.questions.map((faq, faqIdx) => (
                <AccordionItem
                  key={faqIdx}
                  value={`${catIdx}-${faqIdx}`}
                  className="border-b"
                >
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      {/* Still Have Questions */}
      <div className="mt-16 text-center bg-primary-50 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
        <p className="text-lg text-gray-600 mb-6">
          Can't find what you're looking for? Our team is here to help.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="/contact">
            <button className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700">
              Contact Us
            </button>
          </a>
          <a href="/book-consultation">
            <button className="px-6 py-3 border border-primary-600 text-primary-600 rounded-md hover:bg-primary-50">
              Book Consultation
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

