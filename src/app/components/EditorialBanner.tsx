
import Image from "next/image";
import Link from "next/link";

export default function EditorialBanner() {
  return (
    <section className="bg-[#F5F1EA] px-5 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Editorial Image Container */}
        <div className="group relative min-h-[480px] overflow-hidden bg-[#343330] md:min-h-[620px]">

          {/* Background Image */}
          <Image
            src="/images/hero-fashion.png"
            alt="AVENOR timeless fashion editorial campaign"
            fill
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/55" />

          {/* Editorial Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-16 text-center text-white">

            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-7 bg-white/60" />

              <p className="text-[9px] uppercase tracking-[0.35em] text-white/85 md:text-[10px]">
                The AVENOR Journal
              </p>

              <span className="h-px w-7 bg-white/60" />
            </div>

            {/* Main Heading */}
            <h2 className="max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
              The Art of
              <br />
              <span className="italic">
                Everyday Living.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-md text-xs leading-7 text-white/85 md:text-sm md:leading-8">
              Discover a more thoughtful approach to dressing.
              Where timeless design meets modern simplicity.
            </p>

            {/* CTA */}
            <Link
              href="/shop"
              className="mt-10 inline-flex items-center justify-center border border-white/80 px-9 py-4 text-[9px] font-medium uppercase tracking-[0.25em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#343330] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore The Campaign
            </Link>

          </div>
        </div>

        {/* Editorial Caption */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-[8px] uppercase tracking-[0.2em] text-[#A99A89] md:text-[9px]">
            AVENOR — A Study in Simplicity
          </p>

          <p className="text-[8px] uppercase tracking-[0.2em] text-[#A99A89] md:text-[9px]">
            Timeless Essentials
          </p>
        </div>

      </div>
    </section>
  );
}
