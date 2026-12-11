
"use client";

import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
  } = useCart();

  function handleAddToBag(product: (typeof wishlist)[number]) {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: "M",
      quantity: 1,
    });

    removeFromWishlist(product.id);
  }

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Page Introduction */}
      <section className="px-5 py-20 text-center md:px-16 md:py-28">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          Your Personal Selection
        </p>

        <h1 className="font-serif text-5xl md:text-7xl">
          Wishlist.
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          A collection of pieces you love, thoughtfully saved for later.
        </p>
      </section>

      {/* Wishlist Products */}
      <section className="px-5 pb-24 md:px-16">
        <div className="mx-auto max-w-[1440px]">

          {wishlist.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-3xl">
                Your wishlist is empty.
              </p>

              <p className="mt-4 text-sm text-[#77736D]">
                Discover something you love and save it here.
              </p>

              <Link
                href="/shop"
                className="mt-8 inline-block bg-[#343330] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] transition hover:bg-[#A99A89]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8 border-b border-[#DED2C3] pb-5">
                <p className="text-xs text-[#77736D]">
                  {wishlist.length} Saved{" "}
                  {wishlist.length === 1 ? "Item" : "Items"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {wishlist.map((product) => (
                  <div key={product.id} className="group">

                    {/* Product Image */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]">
                      <Link href={`/products/${product.slug}`}>
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label="Remove from wishlist"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1EA] text-lg transition hover:bg-white"
                      >
                        ♥
                      </button>
                    </div>

                    {/* Product Information */}
                    <div className="mt-5">
                      <Link href={`/products/${product.slug}`}>
                        <h2 className="font-serif text-lg">
                          {product.name}
                        </h2>
                      </Link>

                      <p className="mt-3 text-xs tracking-wide">
                        ${product.price.toFixed(2)}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleAddToBag(product)}
                        className="mt-5 w-full border border-[#343330] px-4 py-3 text-[9px] uppercase tracking-[0.15em] transition hover:bg-[#343330] hover:text-[#F5F1EA]"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}
