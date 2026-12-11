
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Hero */}
      <section className="px-5 py-24 text-center md:px-16 md:py-36">
        <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          The Story of AVENOR
        </p>

        <h1 className="mx-auto max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
          Less, but better.
          <br />
          Always timeless.
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#77736D]">
          We create thoughtful essentials for a wardrobe that
          moves effortlessly through everyday life.
        </p>
      </section>

      {/* Editorial Image */}
      <section className="px-5 md:px-16">
        <div className="relative mx-auto aspect-[16/9] max-w-[1440px] overflow-hidden bg-[#DED2C3]">
          <Image
            src="/images/hero-fashion.png"
            alt="AVENOR fashion editorial"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="px-5 py-24 md:px-16 md:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-2 md:gap-24">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Our Philosophy
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              A Philosophy of Timeless Style.
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-6 text-sm leading-8 text-[#77736D]">
            <p>
              At AVENOR, we believe true style is found in
              simplicity. Every piece is thoughtfully considered,
              balancing timeless design, everyday comfort, and
              refined details.
            </p>

            <p>
              Our philosophy is simple: create essentials that
              move effortlessly with modern life, beyond seasons
              and passing trends.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-[#DED2C3] px-5 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-16 text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#8F8071]">
              What Defines Us
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              The AVENOR Principles.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="border-t border-[#A99A89] pt-6">
              <p className="mb-6 text-xs tracking-[0.2em] text-[#8F8071]">
                01
              </p>

              <h3 className="font-serif text-2xl">
                Timeless Design
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#77736D]">
                Thoughtful silhouettes and enduring aesthetics
                that remain relevant beyond seasonal trends.
              </p>
            </div>

            <div className="border-t border-[#A99A89] pt-6">
              <p className="mb-6 text-xs tracking-[0.2em] text-[#8F8071]">
                02
              </p>

              <h3 className="font-serif text-2xl">
                Considered Quality
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#77736D]">
                A focus on refined details, comfortable materials,
                and considered everyday essentials.
              </p>
            </div>

            <div className="border-t border-[#A99A89] pt-6">
              <p className="mb-6 text-xs tracking-[0.2em] text-[#8F8071]">
                03
              </p>

              <h3 className="font-serif text-2xl">
                Everyday Versatility
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#77736D]">
                Versatile pieces designed to work together
                and adapt naturally to modern living.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 py-24 text-center md:py-32">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Discover AVENOR
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          Make simplicity your signature.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          Explore a considered collection of timeless essentials
          designed for modern living.
        </p>

        <Link
          href="/shop"
          className="mt-9 inline-block bg-[#343330] px-10 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] transition hover:bg-[#A99A89]"
        >
          Explore Collection
        </Link>
      </section>

      <Footer />
    </main>
  );
}
