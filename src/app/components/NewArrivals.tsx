
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const products = [
  {
    name: "The Essential Knit",
    description: "Soft Cotton Blend",
    price: 95,
    label: "NEW ARRIVAL",
    image: "/images/products/05-essential-knit.jpeg",
    slug: "essential-knit",
  },
  {
    name: "The Modern Blazer",
    description: "Relaxed Tailored Fit",
    price: 180,
    label: "NEW ARRIVAL",
    image: "/images/products/06-modern-blazer.jpeg",
    slug: "modern-blazer",
  },
  {
    name: "The Everyday Shirt",
    description: "Premium Cotton",
    price: 89,
    label: "NEW ARRIVAL",
    image: "/images/products/07-everyday-shirt.jpeg",
    slug: "everyday-shirt",
  },
  {
    name: "The Minimal Tote",
    description: "Structured Everyday Bag",
    price: 150,
    label: "NEW ARRIVAL",
    image: "/images/products/08-minimal-tote.jpeg",
    slug: "minimal-tote",
  },
];

export default function NewArrivals() {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();

  const handleWishlist = (product: (typeof products)[number]) => {
    if (isInWishlist(product.slug)) {
      removeFromWishlist(product.slug);
      return;
    }

    addToWishlist({
      id: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
  };

  return (
    <section className="bg-[#F5F1EA] px-5 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A99A89]" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
                Just Arrived
              </p>
            </div>

            <h2 className="font-serif text-4xl text-[#343330] md:text-5xl">
              New Arrivals
            </h2>

            <p className="mt-4 max-w-sm text-xs leading-6 text-[#77736D]">
              Fresh perspectives on timeless essentials, thoughtfully
              selected for the modern wardrobe.
            </p>
          </div>

          <Link
            href="/shop?category=new-arrivals"
            className="hidden border-b border-[#A99A89] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#343330] transition-colors duration-300 hover:border-[#343330] hover:text-[#A99A89] md:block"
          >
            View All
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
          {products.map((product) => {
            const saved = isInWishlist(product.slug);

            return (
              <article key={product.slug} className="group min-w-0">

                {/* Product Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]">

                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`View ${product.name}`}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} by AVENOR`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>

                  {/* New Label */}
                  <span className="pointer-events-none absolute left-3 top-3 z-10 bg-[#F5F1EA] px-3 py-2 text-[8px] font-medium tracking-[0.15em] text-[#343330]">
                    {product.label}
                  </span>

                  {/* Wishlist */}
                  <button
                    type="button"
                    onClick={() => handleWishlist(product)}
                    aria-label={
                      saved
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    aria-pressed={saved}
                    className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                      saved
                        ? "bg-[#343330] text-white"
                        : "bg-[#F5F1EA] text-[#343330] hover:bg-[#343330] hover:text-white"
                    }`}
                  >
                    <span className="text-lg leading-none">
                      {saved ? "♥" : "♡"}
                    </span>
                  </button>

                  {/* View Product */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="absolute inset-x-0 bottom-0 z-10 hidden translate-y-full bg-[#343330] py-4 text-center text-[9px] uppercase tracking-[0.2em] text-white transition-transform duration-300 group-hover:translate-y-0 md:block"
                  >
                    View Product
                  </Link>
                </div>

                {/* Product Information */}
                <div className="mt-5">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-serif text-base text-[#343330] transition-colors duration-300 hover:text-[#A99A89] md:text-lg">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-1 text-[10px] text-[#A99A89] md:text-xs">
                    {product.description}
                  </p>

                  <p className="mt-3 text-xs font-medium tracking-wide text-[#343330]">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile View All */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/shop?category=new-arrivals"
            className="inline-block border-b border-[#A99A89] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#343330]"
          >
            View All Arrivals
          </Link>
        </div>

      </div>
    </section>
  );
}
