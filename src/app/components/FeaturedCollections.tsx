
import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    name: "Essentials",
    description: "Timeless pieces for everyday living.",
    image: "/images/products/01-signature-shirt.jpeg",
    href: "/shop?category=clothing",
    number: "01",
  },
  {
    name: "New Arrivals",
    description: "Refined designs for modern wardrobes.",
    image: "/images/products/04-essential-blazer.jpeg",
    href: "/shop?category=new-arrivals",
    number: "02",
  },
  {
    name: "Accessories",
    description: "The finishing touches to your style.",
    image: "/images/products/03-everyday-bag.jpeg",
    href: "/shop?category=accessories",
    number: "03",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="bg-[#F5F1EA] px-5 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 md:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#A99A89]" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Explore AVENOR
            </p>
          </div>

          <h2 className="font-serif text-4xl leading-tight text-[#343330] md:text-5xl">
            Discover Our Collections
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#77736D]">
            Thoughtfully curated essentials designed to bring simplicity
            and refinement to your everyday wardrobe.
          </p>
        </div>

        {/* Collection Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
          {collections.map((collection) => (
            <Link
              href={collection.href}
              key={collection.number}
              aria-label={`Explore ${collection.name} collection`}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]">

                {/* Collection Image */}
                <Image
                  src={collection.image}
                  alt={`${collection.name} fashion collection`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Collection Content */}
                <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-8">

                  <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-white/75">
                    Collection {collection.number}
                  </p>

                  <h3 className="font-serif text-3xl md:text-4xl">
                    {collection.name}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-white/85">
                    {collection.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="border-b border-white/80 pb-2 text-[9px] font-medium uppercase tracking-[0.2em]">
                      Explore Collection
                    </span>

                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
