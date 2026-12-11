
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F5F1EA] px-5 py-12 md:px-16 md:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">

        {/* Editorial Content */}
        <div className="flex flex-col items-start">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-[#A99A89]" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              The Art of Timeless Dressing
            </p>
          </div>

          <h1 className="font-serif text-6xl leading-[1.05] tracking-tight text-[#343330] md:text-7xl lg:text-8xl">
            Elevate Your
            <br />
            <span className="italic">Everyday.</span>
          </h1>

          <p className="mt-8 max-w-sm text-sm leading-8 text-[#77736D]">
            Thoughtfully designed essentials for the modern wardrobe.
            Discover timeless pieces made to move effortlessly with you.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center border border-[#343330] bg-[#343330] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFFFFF] shadow-sm transition-all duration-300 hover:border-[#171717] hover:bg-[#171717] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A99A89]"
            >
              Explore Collection
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center border-b border-[#A99A89] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#343330] transition-all duration-300 hover:border-[#343330] hover:text-[#171717]"
            >
              Discover Our Story
            </Link>
          </div>

          <div className="mt-16 hidden items-center gap-4 md:flex">
            <span className="text-xs tracking-[0.2em] text-[#A99A89]">
              01
            </span>
            <span className="h-px w-12 bg-[#DED2C3]" />
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
              Timeless Essentials
            </span>
          </div>
        </div>

        {/* Editorial Image */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#DED2C3]">
            <Image
              src="/images/hero-fashion.png"
              alt="AVENOR minimalist fashion editorial"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
              AVENOR — Collection 01
            </p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
              Modern Living
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
