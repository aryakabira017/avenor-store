
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const returnSteps = [
  {
    number: "01",
    title: "Contact Our Team",
    description:
      "Reach out to our customer support team with your order details and reason for return.",
  },
  {
    number: "02",
    title: "Prepare Your Item",
    description:
      "Ensure the item is unused, unworn, and returned with its original packaging and tags.",
  },
  {
    number: "03",
    title: "Send It Back",
    description:
      "Follow the return instructions provided by our customer support team.",
  },
  {
    number: "04",
    title: "Review & Resolution",
    description:
      "Once the returned item has been inspected, the applicable resolution will be communicated.",
  },
];

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Hero */}
      <section className="px-5 py-24 text-center md:px-16 md:py-32">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Customer Care
        </p>

        <h1 className="font-serif text-5xl md:text-7xl">
          Returns & Exchanges.
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          We want every AVENOR piece to feel right for you.
          Find out more about our return and exchange process.
        </p>
      </section>

      {/* Return Policy */}
      <section className="px-5 pb-24 md:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-2 md:gap-24">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Our Policy
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              A considered experience, from start to finish.
            </h2>
          </div>

          <div className="space-y-7 text-sm leading-8 text-[#77736D]">
            <p>
              If an item does not meet your expectations, you
              may be eligible to request a return or exchange
              within 14 days of delivery.
            </p>

            <p>
              Items must be unused, unworn, unwashed, and
              returned in their original condition with all
              original tags and packaging.
            </p>

            <p>
              All requests are subject to review and approval.
              Please contact our customer support team before
              sending any item back.
            </p>
          </div>
        </div>
      </section>

      {/* Return Conditions */}
      <section className="bg-[#DED2C3] px-5 py-24 md:px-16 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#8F8071]">
              Before You Return
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Return Conditions.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border-t border-[#A99A89] pt-6">
              <h3 className="font-serif text-2xl">
                Eligible Items
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#77736D]">
                <li>Unused and unworn products.</li>
                <li>Original tags and packaging included.</li>
                <li>Proof of purchase available.</li>
                <li>Return request submitted within the stated period.</li>
              </ul>
            </div>

            <div className="border-t border-[#A99A89] pt-6">
              <h3 className="font-serif text-2xl">
                Non-Eligible Items
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#77736D]">
                <li>Products showing signs of wear or use.</li>
                <li>Items without original tags or packaging.</li>
                <li>Products damaged through improper handling.</li>
                <li>Items outside the return period.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Return Process */}
      <section className="px-5 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              How It Works
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              The Return Process.
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-4">
            {returnSteps.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#DED2C3] pt-6"
              >
                <p className="mb-8 text-xs tracking-[0.2em] text-[#A99A89]">
                  {step.number}
                </p>

                <h3 className="font-serif text-2xl">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#77736D]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund Information */}
      <section className="bg-[#343330] px-5 py-20 text-[#F5F1EA] md:px-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Refunds
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              A clear and considered resolution.
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#DED2C3]">
            Once an eligible return has been received and
            inspected, refund or exchange options will be
            communicated. Refund processing times may vary
            depending on the original payment method and
            payment provider.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 py-24 text-center md:py-28">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Need Assistance?
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          We are here to help.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-[#77736D]">
          Contact our team for questions about returns,
          exchanges, or your order.
        </p>

        <Link
          href="/contact"
          className="mt-9 inline-block bg-[#343330] px-10 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] transition hover:bg-[#A99A89]"
        >
          Contact Us
        </Link>
      </section>

      <Footer />
    </main>
  );
}
