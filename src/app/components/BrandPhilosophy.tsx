
export default function BrandPhilosophy() {
  return (
    <section className="overflow-hidden bg-[#F5F1EA] px-5 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Label */}
        <div className="mb-12 flex items-center gap-3 md:mb-20">
          <span className="h-px w-8 bg-[#A99A89]" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
            The AVENOR Philosophy
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-start gap-12 md:grid-cols-[1.3fr_0.7fr] md:gap-20">

          {/* Main Statement */}
          <div>
            <h2 className="font-serif text-5xl leading-[1.12] tracking-tight text-[#343330] md:text-6xl lg:text-7xl">
              A Philosophy of
              <br />
              <span className="italic text-[#A99A89]">
                Timeless Style.
              </span>
            </h2>

            <div className="mt-10 max-w-xl space-y-6 text-sm leading-8 text-[#77736D] md:mt-12">
              <p>
                At AVENOR, we believe true style is found in simplicity.
                Every piece is thoughtfully considered, balancing timeless
                design, everyday comfort, and refined details.
              </p>

              <p>
                Our philosophy is simple: create essentials that move
                effortlessly with modern life, beyond seasons and passing trends.
              </p>
            </div>
          </div>

          {/* Brand Statement */}
          <div className="flex h-full flex-col justify-end border-t border-[#DED2C3] pt-8 md:mt-40 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
              Our Point of View
            </p>

            <p className="mt-6 font-serif text-3xl italic leading-relaxed text-[#343330] md:text-4xl">
              Less, but better.
            </p>

            <span className="mt-8 h-px w-12 bg-[#A99A89]" />

            <p className="mt-6 max-w-xs text-xs leading-7 text-[#77736D]">
              Designed with intention. Made for everyday living.
              Created to remain relevant beyond seasons.
            </p>

            <p className="mt-12 text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
              AVENOR — Timeless Essentials
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
