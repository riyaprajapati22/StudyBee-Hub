"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    question: "What services do you provide?",
    answer:
      "We offer assignment help, homework assistance, research papers, programming support, presentations, dissertations, and more.",
  },
  {
    question: "Is the work original?",
    answer:
      "Yes. All work is prepared from scratch and checked for originality.",
  },
  {
    question: "Do you deliver on time?",
    answer:
      "Absolutely. Meeting deadlines is one of our top priorities.",
  },
  {
    question: "How can I contact StudyBee Hub?",
    answer:
      "You can contact us via WhatsApp, phone call, email, or through the contact page.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <FadeIn>
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">

          <div className="text-center">

            <span className="bg-black text-yellow-400 px-4 py-2 rounded-full font-medium">
              ❓ FAQ
            </span>

            <h2 className="font-luxury text-5xl font-bold mt-6 text-black">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-gray-600">
              Everything you need to know about our services.
            </p>

          </div>

          <div className="mt-16 space-y-4">

            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="
                  bg-white
                  border
                  border-yellow-400
                  rounded-2xl
                  overflow-hidden
                  shadow-sm
                "
              >
                <button
                  onClick={() =>
                    setOpenIndex(
                      openIndex === index ? null : index
                    )
                  }
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    px-6
                    py-5
                    text-left
                    font-semibold
                    text-black
                  "
                >
                  {faq.question}

                  <ChevronDown
                    className={`transition-transform duration-300 ${
                      openIndex === index
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-5 text-gray-600 leading-7">
                    {faq.answer}
                  </div>
                )}

              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}


