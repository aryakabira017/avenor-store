
"use client";

import { useState } from "react";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const faqSections = [
  {
    title: "Orders & Payments",
    questions: [
      {
        question: "How can I place an order?",
        answer:
          "Browse our collections, select your preferred item, choose a size if applicable, and add it to your bag. When you are ready, proceed to checkout and complete the order details.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "If you need to modify or cancel an order, please contact our support team as soon as possible. Changes may not be possible once an order has been processed.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "AVENOR's payment options will be displayed during checkout. Available payment methods may vary depending on your location.",
      },
      {
        question: "How do I know if my order is confirmed?",
        answer:
          "Once your order has been successfully placed, you should receive an order confirmation with the details of your purchase.",
      },
    ],
  },
  {
    title: "Shipping & Delivery",
    questions: [
      {
        question: "Where does AVENOR ship?",
        answer:
          "AVENOR is designed for a global audience. Available shipping destinations and delivery options will be shown during checkout.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Delivery times depend on your destination and selected shipping method. Estimated delivery information will be provided during checkout.",
      },
      {
        question: "Is shipping free?",
        answer:
          "Complimentary shipping is offered on orders over $150 in this concept store. Actual shipping terms would be confirmed at checkout.",
      },
      {
        question: "Can I track my order?",
        answer:
          "When order tracking is available, tracking information will be shared after your order has been dispatched.",
      },
    ],
  },
  {
    title: "Returns & Refunds",
    questions: [
      {
        question: "What is your return policy?",
        answer:
          "Our concept return policy allows eligible items to be returned within 14 days of delivery. Please visit our Returns & Exchanges page for more information.",
      },
      {
        question: "How do I request a return?",
        answer:
          "Contact our support team with your order details and the reason for your return. Our team will guide you through the next steps.",
      },
      {
        question: "When will I receive my refund?",
        answer:
          "Once a returned item has been received and approved, refunds would be processed to the original payment method. Processing times may vary.",
      },
    ],
  },
  {
    title: "Products & Sizing",
    questions: [
      {
        question: "How do I choose the right size?",
        answer:
          "We recommend checking the size guide available on the product page before placing your order. If you are between sizes, consider the fit description of the item.",
      },
      {
        question: "Will products be restocked?",
        answer:
          "Selected pieces may be restocked depending on availability. Follow our updates or contact our support team for product information.",
      },
      {
        question: "How should I care for my AVENOR pieces?",
        answer:
          "Care instructions may differ by fabric and product. Always follow the care label attached to your garment to help maintain its quality.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const toggleQuestion = (id: string) => {
    setOpenQuestion((current) => (current === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Hero */}
      <section className="px-5 pb-16 pt-20 text-center md:px-16 md:pb-24 md:pt-28">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Customer Care
        </p>

        <h1 className="font-serif text-5xl font-normal tracking-tight md:text-7xl">
          Frequently Asked Questions.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#77736D] md:text-base">
          Find answers to common questions about shopping with AVENOR.
          We are here to make your experience simple and effortless.
        </p>
      </section>

      {/* FAQ Content */}
      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
        {faqSections.map((section, sectionIndex) => (
          <div key={section.title} className="mb-14">
            <div className="mb-6 border-b border-[#DED2C3] pb-4">
              <h2 className="font-serif text-2xl md:text-3xl">
                {section.title}
              </h2>
            </div>

            <div>
              {section.questions.map((item, questionIndex) => {
                const questionId = `${sectionIndex}-${questionIndex}`;
                const isOpen = openQuestion === questionId;

                return (
                  <div
                    key={questionId}
                    className="border-b border-[#DED2C3]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleQuestion(questionId)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-[#A99A89]"
                    >
                      <span className="text-sm font-medium leading-6 md:text-base">
                        {item.question}
                      </span>

                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DED2C3] text-lg font-light">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-[#77736D]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Contact CTA */}
      <section className="bg-[#DED2C3] px-5 py-20 text-center md:py-24">
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#77736D]">
          Still Need Help?
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          We're Here to Help.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77736D]">
          Can't find what you're looking for? Get in touch with our team
          and we'll be happy to assist you.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-flex items-center justify-center bg-[#343330] px-9 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#171717]"
        >
          Contact Us
        </a>
      </section>

      <Footer />
    </main>
  );
}
