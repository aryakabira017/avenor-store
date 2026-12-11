
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const products = [
  {
    name: "The Signature Shirt",
    description: "Relaxed Cotton Fit",
    price: 89,
    image: "/images/products/01-signature-shirt.jpeg",
    slug: "signature-shirt",
    category: "Clothing",
  },
  {
    name: "The Form Trouser",
    description: "Tailored Wide-Leg Fit",
    price: 120,
    image: "/images/products/02-form-trouser.jpeg",
    slug: "form-trouser",
    category: "Clothing",
  },
  {
    name: "The Everyday Bag",
    description: "Structured Leather Design",
    price: 150,
    image: "/images/products/03-everyday-bag.jpeg",
    slug: "everyday-bag",
    category: "Accessories",
  },
  {
    name: "The Essential Blazer",
    description: "Relaxed Tailored Fit",
    price: 180,
    image: "/images/products/04-essential-blazer.jpeg",
    slug: "essential-blazer",
    category: "Clothing",
  },
  {
    name: "The Essential Knit",
    description: "Soft Cotton Blend",
    price: 95,
    image: "/images/products/05-essential-knit.jpeg",
    slug: "essential-knit",
    category: "Clothing",
  },
  {
    name: "The Modern Blazer",
    description: "Relaxed Tailored Fit",
    price: 180,
    image: "/images/products/06-modern-blazer.jpeg",
    slug: "modern-blazer",
    category: "Clothing",
  },
  {
    name: "The Everyday Shirt",
    description: "Premium Cotton",
    price: 89,
    image: "/images/products/07-everyday-shirt.jpeg",
    slug: "everyday-shirt",
    category: "Clothing",
  },
  {
    name: "The Minimal Tote",
    description: "Structured Everyday Bag",
    price: 150,
    image: "/images/products/08-minimal-tote.jpeg",
    slug: "minimal-tote",
    category: "Accessories",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return products.filter((product) =>
      [
        product.name,
        product.description,
        product.category,
      ].some((value) => value.toLowerCase().includes(searchTerm))
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      <section className="px-5 py-20 md:px-16 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Find Your Essentials
            </p>

            <h1 className="font-serif text-5xl md:text-7xl">
              Search.
            </h1>

            <p className="mt-5 text-sm text-[#77736D]">
              Discover pieces designed for everyday living.
            </p>
          </div>

          <div className="mx-auto mb-12 max-w-2xl">
            <label
              htmlFor="product-search"
              className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#A99A89]"
            >
              Search Products
            </label>

            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by product name..."
              className="w-full border-b border-[#A99A89] bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#A99A89] focus:border-[#343330]"
            />
          </div>

          {query.trim() !== "" && (
            <>
              <p className="mb-8 text-xs text-[#77736D]">
                {filteredProducts.length > 0
                  ? `Found ${filteredProducts.length} products`
                  : "No products found"}
              </p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <div key={product.slug} className="group">
                    <Link href={`/products/${product.slug}`}>
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div className="mt-5">
                        <p className="mb-2 text-[9px] uppercase tracking-[0.15em] text-[#A99A89]">
                          {product.category}
                        </p>

                        <h2 className="font-serif text-lg">
                          {product.name}
                        </h2>

                        <p className="mt-1 text-xs text-[#A99A89]">
                          {product.description}
                        </p>

                        <p className="mt-3 text-xs tracking-wide">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                    </Link>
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
