
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const shippingOptions = [
  {
    number: "01",
    title: "Standard Delivery",
    time: "3–7 Business Days",
    description:
      "A convenient delivery option for your everyday essentials.",
  },
  {
    number: "02",
    title: "Express Delivery",
    time: "1–3 Business Days",
    description:
      "For those who prefer to receive their order sooner.",
  },
  {
    number: "03",
    title: "International Delivery",
    time: "7–14 Business Days",
    description:
      "Selected international destinations may be eligible for delivery.",
  },
];

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Hero */}
      <section className="px-5 py-24 text-center md:px-16 md:py-32">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Delivery Information
        </p>

        <h1 className="font-serif text-5xl md:text-7xl">
          Shipping & Delivery.
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          Every AVENOR order is prepared with care.
          Discover the delivery options available for your purchase.
        </p>
      </section>

      {/* Shipping Options */}
      <section className="px-5 pb-24 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Delivery Options
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Choose Your Delivery.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {shippingOptions.map((option) => (
              <div
                key={option.number}
                className="border-t border-[#A99A89] pt-7"
              >
                <p className="mb-8 text-xs tracking-[0.2em] text-[#A99A89]">
                  {option.number}
                </p>

                <h3 className="font-serif text-2xl">
                  {option.title}
                </h3>

                <p className="mt-4 text-xs uppercase tracking-[0.15em] text-[#A99A89]">
                  {option.time}
                </p>

                <p className="mt-5 text-sm leading-7 text-[#77736D]">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Policy */}
      <section className="bg-[#DED2C3] px-5 py-24 md:px-16 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-2 md:gap-24">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#8F8071]">
              Shipping Policy
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Thoughtfully prepared. Carefully delivered.
            </h2>
          </div>

          <div className="space-y-8 text-sm leading-8 text-[#77736D]">
            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.15em] text-[#343330]">
                Order Processing
              </h3>

              <p>
                Orders are typically prepared within 1–2 business
                days. Processing times may vary during busy periods.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.15em] text-[#343330]">
                Delivery Estimates
              </h3>

              <p>
                Delivery estimates begin after an order has been
                processed and handed to the delivery carrier.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.15em] text-[#343330]">
                Shipping Costs
              </h3>

              <p>
                Applicable shipping fees will be displayed during
                checkout before an order is placed.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.15em] text-[#343330]">
                Tracking Your Order
              </h3>

              <p>
                Tracking details can be provided once an order
                has been dispatched.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complimentary Shipping */}
      <section className="px-5 py-24 text-center md:py-32">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          A Little Something Extra
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          Complimentary Shipping.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          Enjoy complimentary standard shipping on orders
          over $150.
        </p>

        <Link
          href="/shop"
          className="mt-9 inline-block bg-[#343330] px-10 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] transition hover:bg-[#A99A89]"
        >
          Explore Collection
        </Link>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-[#DED2C3] px-5 py-16 text-center">
        <h2 className="font-serif text-3xl">
          Need assistance with delivery?
        </h2>

        <p className="mt-4 text-sm text-[#77736D]">
          Our team is here to help with your questions.
        </p>

        <Link
          href="/contact"
          className="mt-6 inline-block border-b border-[#343330] pb-2 text-[10px] uppercase tracking-[0.2em] transition hover:text-[#A99A89]"
        >
          Contact Us
        </Link>
      </section>

      <Footer />
    </main>
  );
}
