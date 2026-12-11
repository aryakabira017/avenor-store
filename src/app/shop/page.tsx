
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const products = [
  {
    name: "The Signature Shirt",
    description: "Relaxed Cotton Fit",
    price: 89,
    image: "/images/products/01-signature-shirt.jpeg",
    slug: "signature-shirt",
    category: "Clothing",
    gender: "Men",
    isNew: false,
  },
  {
    name: "The Form Trouser",
    description: "Tailored Wide-Leg Fit",
    price: 120,
    image: "/images/products/02-form-trouser.jpeg",
    slug: "form-trouser",
    category: "Clothing",
    gender: "Men",
    isNew: true,
  },
  {
    name: "The Everyday Bag",
    description: "Structured Leather Design",
    price: 150,
    image: "/images/products/03-everyday-bag.jpeg",
    slug: "everyday-bag",
    category: "Accessories",
    gender: "Unisex",
    isNew: false,
  },
  {
    name: "The Essential Blazer",
    description: "Relaxed Tailored Fit",
    price: 180,
    image: "/images/products/04-essential-blazer.jpeg",
    slug: "essential-blazer",
    category: "Clothing",
    gender: "Women",
    isNew: false,
  },
  {
    name: "The Essential Knit",
    description: "Soft Cotton Blend",
    price: 95,
    image: "/images/products/05-essential-knit.jpeg",
    slug: "essential-knit",
    category: "Clothing",
    gender: "Women",
    isNew: true,
  },
  {
    name: "The Modern Blazer",
    description: "Relaxed Tailored Fit",
    price: 180,
    image: "/images/products/06-modern-blazer.jpeg",
    slug: "modern-blazer",
    category: "Clothing",
    gender: "Men",
    isNew: true,
  },
  {
    name: "The Everyday Shirt",
    description: "Premium Cotton",
    price: 89,
    image: "/images/products/07-everyday-shirt.jpeg",
    slug: "everyday-shirt",
    category: "Clothing",
    gender: "Women",
    isNew: false,
  },
  {
    name: "The Minimal Tote",
    description: "Structured Everyday Bag",
    price: 150,
    image: "/images/products/08-minimal-tote.jpeg",
    slug: "minimal-tote",
    category: "Accessories",
    gender: "Unisex",
    isNew: true,
  },
];

const pageTitles: Record<string, string> = {
  all: "The Collection.",
  men: "The Men's Edit.",
  women: "The Women's Edit.",
  accessories: "The Finishing Touch.",
  "new-arrivals": "New Perspectives.",
  clothing: "Everyday Essentials.",
};

const pageDescriptions: Record<string, string> = {
  all: "Timeless essentials, thoughtfully designed for the rhythm of modern living.",
  men: "A considered selection of timeless essentials, refined silhouettes, and versatile pieces designed for modern living.",
  women: "Discover refined essentials and effortless silhouettes, thoughtfully designed to bring understated elegance to everyday dressing.",
  accessories: "Considered accessories that complete the modern wardrobe through simplicity, function, and timeless design.",
  "new-arrivals": "A fresh perspective on everyday dressing. Discover the latest additions to the AVENOR collection.",
  clothing: "Thoughtfully designed clothing that balances timeless form, everyday comfort, and refined details.",
};

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useCart();

  const urlCategory = searchParams.get("category") || "all";

  const [category, setCategory] = useState(urlCategory);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  function handleCategoryChange(value: string) {
    setCategory(value);

    if (value === "all") {
      router.push("/shop");
    } else {
      router.push(`/shop?category=${value}`);
    }
  }

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category === "men") {
      result = result.filter(
        (product) =>
          product.gender === "Men" || product.gender === "Unisex"
      );
    } else if (category === "women") {
      result = result.filter(
        (product) =>
          product.gender === "Women" || product.gender === "Unisex"
      );
    } else if (category === "accessories") {
      result = result.filter(
        (product) => product.category === "Accessories"
      );
    } else if (category === "new-arrivals") {
      result = result.filter((product) => product.isNew);
    } else if (category === "clothing") {
      result = result.filter(
        (product) => product.category === "Clothing"
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, sort]);

  function toggleWishlist(product: (typeof products)[number]) {
    if (isInWishlist(product.slug)) {
      removeFromWishlist(product.slug);
    } else {
      addToWishlist({
        id: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        slug: product.slug,
      });
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Page Introduction */}
      <section className="px-5 py-20 text-center md:px-16 md:py-28">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          The AVENOR Collection
        </p>

        <h1 className="font-serif text-5xl leading-tight md:text-7xl">
          {pageTitles[category] || pageTitles.all}
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          {pageDescriptions[category] || pageDescriptions.all}
        </p>
      </section>

      {/* Shop Products */}
      <section className="px-5 pb-24 md:px-16">
        <div className="mx-auto max-w-[1440px]">
          {/* Filter and Sorting */}
          <div className="mb-8 flex flex-col gap-5 border-b border-[#DED2C3] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
                Explore Collection
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-4 text-xs">
                {[
                  { label: "All", value: "all" },
                  { label: "Men", value: "men" },
                  { label: "Women", value: "women" },
                  { label: "Clothing", value: "clothing" },
                  { label: "Accessories", value: "accessories" },
                  { label: "New Arrivals", value: "new-arrivals" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleCategoryChange(item.value)}
                    className={`border-b pb-2 transition-colors duration-300 ${
                      category === item.value
                        ? "border-[#343330] text-[#343330]"
                        : "border-transparent text-[#A99A89] hover:border-[#A99A89] hover:text-[#343330]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="sort"
                className="text-[9px] uppercase tracking-[0.2em] text-[#A99A89]"
              >
                Sort By
              </label>

              <select
                id="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="border-b border-[#A99A89] bg-transparent px-2 py-2 text-xs outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Count */}
          <p className="mb-8 text-[10px] uppercase tracking-[0.15em] text-[#A99A89]">
            {filteredProducts.length} Pieces
          </p>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const saved = isInWishlist(product.slug);

                return (
                  <article key={product.slug} className="group">
                    {/* Product Image */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="absolute inset-0"
                        aria-label={`View ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      </Link>

                      {/* New Label */}
                      {product.isNew && (
                        <span className="pointer-events-none absolute left-3 top-3 z-10 bg-[#F5F1EA] px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-[#343330]">
                          New Arrival
                        </span>
                      )}

                      {/* Wishlist Button */}
                      <button
                        type="button"
                        aria-label={
                          saved
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        aria-pressed={saved}
                        onClick={() => toggleWishlist(product)}
                        className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full text-lg shadow-sm transition-all duration-300 hover:scale-110 ${
                          saved
                            ? "bg-[#343330] text-white"
                            : "bg-[#F5F1EA] text-[#343330] hover:bg-white"
                        }`}
                      >
                        {saved ? "♥" : "♡"}
                      </button>

                      {/* Quick View Link */}
                      <Link
                        href={`/products/${product.slug}`}
                        className="absolute bottom-0 left-0 right-0 hidden translate-y-full bg-[#F5F1EA]/95 py-4 text-center text-[9px] uppercase tracking-[0.2em] text-[#343330] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block"
                      >
                        View Product
                      </Link>
                    </div>

                    {/* Product Information */}
                    <div className="mt-5">
                      <p className="mb-2 text-[9px] uppercase tracking-[0.16em] text-[#A99A89]">
                        {product.category}
                      </p>

                      <Link href={`/products/${product.slug}`}>
                        <h2 className="font-serif text-lg text-[#343330] transition-colors duration-300 hover:text-[#A99A89] md:text-xl">
                          {product.name}
                        </h2>
                      </Link>

                      <p className="mt-1 text-[11px] text-[#8B877F]">
                        {product.description}
                      </p>

                      <p className="mt-3 text-xs tracking-wide text-[#343330]">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="py-20 text-center text-sm text-[#77736D]">
              No pieces found in this collection.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
          <AnnouncementBar />
          <Header />
          <section className="flex min-h-[50vh] items-center justify-center px-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A99A89]">
              Loading Collection...
            </p>
          </section>
          <Footer />
        </main>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
