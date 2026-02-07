import React, { useState } from "react";
import PageHeader from "../assets/components/PageHeader";

const faqs = [
  {
    question: "How long does delivery take?",
    answer: "Delivery usually takes 3–5 business days."
  },
  {
    question: "Can I return a product?",
    answer: "Yes, you can return products within 7 days."
  },
  {
    question: "What payment methods are available?",
    answer: "We accept card, mobile banking and cash on delivery."
  }
];

function FAQs() {
  const [active, setActive] = useState(null);

  return (
    <>
      <PageHeader title="FAQs" subtitle="Frequently Asked Questions" />

      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-lg mb-4"
          >
            <button
              aria-expanded={active === index}
              onClick={() =>
                setActive(active === index ? null : index)
              }
              className="w-full flex justify-between items-center p-4 font-medium text-left"
            >
              <span>{faq.question}</span>
              <span className="text-xl">
                {active === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                active === index ? "max-h-40 p-4" : "max-h-0 px-4"
              } text-gray-600 bg-gray-50`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default FAQs;

