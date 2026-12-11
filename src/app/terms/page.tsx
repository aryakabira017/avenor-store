
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const sections = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using the AVENOR website, you agree to these Terms & Conditions.",
      "If you do not agree with these terms, please discontinue using the website.",
    ],
  },
  {
    title: "2. Products and Availability",
    paragraphs: [
      "AVENOR aims to present product descriptions, images, colors, and details as accurately as possible.",
      "Product availability may change without notice. We reserve the right to limit quantities or discontinue products when necessary.",
    ],
  },
  {
    title: "3. Pricing and Payment",
    paragraphs: [
      "All prices displayed on this website are shown in USD unless otherwise stated.",
      "Prices, promotions, and payment options may be updated from time to time. Any applicable taxes or additional charges should be displayed before an order is completed.",
    ],
  },
  {
    title: "4. Orders and Confirmation",
    paragraphs: [
      "Submitting an order represents a request to purchase the selected products.",
      "An order should be considered confirmed only after the appropriate confirmation process has been completed. We reserve the right to cancel orders in cases such as pricing errors or suspected fraudulent activity.",
    ],
  },
  {
    title: "5. Shipping and Delivery",
    paragraphs: [
      "Delivery estimates are provided as general guidance and may vary depending on destination, carrier availability, and other circumstances.",
      "For more information, please visit our Shipping Information page.",
    ],
  },
  {
    title: "6. Returns and Exchanges",
    paragraphs: [
      "Eligible products may be returned or exchanged in accordance with our Returns & Exchanges policy.",
      "Please review the return conditions and instructions before submitting a return request.",
    ],
  },
  {
    title: "7. Intellectual Property",
    paragraphs: [
      "Website content, including brand elements, product imagery, text, graphics, and visual design, is intended to remain the property of its respective owners.",
      "You may not reproduce, distribute, or commercially use website materials without appropriate permission.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, AVENOR shall not be responsible for indirect or incidental losses arising from the use of this website.",
      "Nothing in these terms is intended to exclude rights or protections that cannot legally be excluded.",
    ],
  },
  {
    title: "9. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions when necessary.",
      "Updated terms will be published on this page. Continued use of the website after changes are published may constitute acceptance of the revised terms where permitted by law.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      <section className="px-5 pb-20 pt-20 md:px-16 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              CUSTOMER INFORMATION
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Terms & Conditions.
            </h1>

            <p className="mt-6 text-sm leading-7 text-[#77736D]">
              Please review the terms that apply when browsing and shopping
              with AVENOR.
            </p>

            <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#A99A89]">
              Last updated: December 11, 2026
            </p>
          </div>

          <div className="mx-auto mt-20 max-w-3xl border-t border-[#DED2C3]">
            {sections.map((section) => (
              <section
                key={section.title}
                className="border-b border-[#DED2C3] py-9"
              >
                <h2 className="font-serif text-2xl md:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-8 text-[#77736D]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl bg-[#DED2C3]/40 p-8 md:p-10">
            <h2 className="font-serif text-2xl">
              Need further assistance?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#77736D]">
              If you have questions about these terms, our customer care
              team is available to help.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-block border-b border-[#343330] pb-1 text-[10px] uppercase tracking-[0.2em]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
