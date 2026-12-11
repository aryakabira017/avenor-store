
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import AnnouncementBar from "../../components/AnnouncementBar";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";

type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  details: string;
  material: string;
  care: string;
};

const products: Product[] = [
  {
    slug: "signature-shirt",
    name: "The Signature Shirt",
    description: "Relaxed Cotton Fit",
    price: 89,
    image: "/images/products/01-signature-shirt.jpeg",
    category: "Clothing",
    details:
      "A timeless wardrobe essential designed with a relaxed silhouette. Thoughtful proportions and refined details make it easy to wear throughout the week.",
    material: "100% Premium Cotton",
    care: "Machine wash cold with similar colours. Do not bleach. Iron at low temperature.",
  },
  {
    slug: "form-trouser",
    name: "The Form Trouser",
    description: "Tailored Wide-Leg Fit",
    price: 120,
    image: "/images/products/02-form-trouser.jpeg",
    category: "Clothing",
    details:
      "A modern tailored trouser with a relaxed wide-leg silhouette. Designed to bring effortless sophistication to everyday dressing.",
    material: "Premium Cotton Blend",
    care: "Machine wash cold. Do not bleach. Hang to dry.",
  },
  {
    slug: "everyday-bag",
    name: "The Everyday Bag",
    description: "Structured Leather Design",
    price: 150,
    image: "/images/products/03-everyday-bag.jpeg",
    category: "Accessories",
    details:
      "A versatile everyday companion with a clean structured shape. Designed to complement a considered and effortless wardrobe.",
    material: "Premium Vegan Leather",
    care: "Wipe gently with a soft dry cloth. Keep away from excessive moisture.",
  },
  {
    slug: "essential-blazer",
    name: "The Essential Blazer",
    description: "Modern Tailored Silhouette",
    price: 180,
    image: "/images/products/04-essential-blazer.jpeg",
    category: "Clothing",
    details:
      "A refined layering piece that balances structure and comfort. Its timeless silhouette makes it suitable for both formal and relaxed occasions.",
    material: "Premium Polyester Blend",
    care: "Dry clean recommended. Store on a suitable hanger.",
  },
  {
    slug: "essential-knit",
    name: "The Essential Knit",
    description: "Soft Everyday Knitwear",
    price: 95,
    image: "/images/products/05-essential-knit.jpeg",
    category: "Clothing",
    details:
      "Soft, comfortable knitwear designed for everyday layering. A minimal silhouette that works effortlessly across seasons.",
    material: "Soft Cotton Knit Blend",
    care: "Hand wash cold. Lay flat to dry. Do not tumble dry.",
  },
  {
    slug: "modern-blazer",
    name: "The Modern Blazer",
    description: "Contemporary Relaxed Fit",
    price: 180,
    image: "/images/products/06-modern-blazer.jpeg",
    category: "Clothing",
    details:
      "A contemporary interpretation of classic tailoring. Clean lines and a relaxed fit create an understated statement.",
    material: "Premium Wool Blend",
    care: "Dry clean only. Store in a cool, dry place.",
  },
  {
    slug: "everyday-shirt",
    name: "The Everyday Shirt",
    description: "Relaxed Essential Fit",
    price: 89,
    image: "/images/products/07-everyday-shirt.jpeg",
    category: "Clothing",
    details:
      "An easy-to-style essential with a relaxed silhouette. Designed for comfort, versatility and timeless everyday wear.",
    material: "100% Cotton",
    care: "Machine wash cold with similar colours. Iron at low temperature.",
  },
  {
    slug: "minimal-tote",
    name: "The Minimal Tote",
    description: "Everyday Carry Design",
    price: 150,
    image: "/images/products/08-minimal-tote.jpeg",
    category: "Accessories",
    details:
      "A functional everyday tote with a minimalist design. Spacious, versatile and thoughtfully considered for modern living.",
    material: "Premium Textured Material",
    care: "Spot clean with a soft damp cloth. Air dry naturally.",
  },
];

const sizeGuide = [
  { size: "S", chest: "88–94 cm", waist: "72–78 cm" },
  { size: "M", chest: "95–101 cm", waist: "79–85 cm" },
  { size: "L", chest: "102–108 cm", waist: "86–92 cm" },
  { size: "XL", chest: "109–115 cm", waist: "93–99 cm" },
];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeDetail, setActiveDetail] = useState("");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const product = products.find(
    (item) => item.slug === params.slug
  );

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
        <AnnouncementBar />
        <Header />

        <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
          <h1 className="font-serif text-4xl">
            Product Not Found
          </h1>

          <p className="mt-4 max-w-md text-sm text-[#81796F]">
            The product you are looking for does not exist
            or may have been moved.
          </p>

          <Link
            href="/shop"
            className="mt-8 bg-[#343330] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#514E48]"
          >
            Back to Collection
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  const isAccessory = product.category === "Accessories";

  const sizes = isAccessory
    ? ["One Size"]
    : ["S", "M", "L", "XL"];

  const currentSize = isAccessory ? "One Size" : selectedSize;

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.slug !== product.slug
    )
    .slice(0, 3);

  function handleAddToBag() {
  if (!product) return;

  addToCart({
    id: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
    size: currentSize,
    quantity: quantity,
  });

    setAdded(true);
  }

  function toggleDetail(detail: string) {
    setActiveDetail(
      activeDetail === detail ? "" : detail
    );
  }

  function changeQuantity(amount: number) {
    setQuantity((previous) =>
      Math.max(1, previous + amount)
    );
    setAdded(false);
  }

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-16">
        <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#8D857B]">
          <Link
            href="/"
            className="transition hover:text-[#343330]"
          >
            Home
          </Link>

          <span>/</span>

          <Link
            href="/shop"
            className="transition hover:text-[#343330]"
          >
            Collection
          </Link>

          <span>/</span>

          <span className="text-[#343330]">
            {product.name}
          </span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 pb-20 pt-10 md:grid-cols-2 md:gap-20 md:px-16 md:pb-28 md:pt-14">

        {/* Product Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E1D7]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center md:py-8">
          <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#A99A89]">
            AVENOR / {product.category}
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm text-[#81796F]">
            {product.description}
          </p>

          <p className="mt-7 text-lg tracking-wide">
            ${product.price.toFixed(2)} USD
          </p>

          <div className="my-8 h-px bg-[#DED2C3]" />

          <p className="max-w-lg text-sm leading-7 text-[#716B63]">
            {product.details}
          </p>

          {/* Size Selection */}
          <div className="mt-9">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em]">
                Select Size
              </p>

              {!isAccessory && (
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[10px] text-[#8D857B] underline underline-offset-4 transition hover:text-[#343330]"
                >
                  Size Guide
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    setAdded(false);
                  }}
                  className={`flex h-12 min-w-12 items-center justify-center border px-4 text-[11px] transition ${
                    currentSize === size
                      ? "border-[#343330] bg-[#343330] text-white"
                      : "border-[#CFC4B7] text-[#343330] hover:border-[#343330]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em]">
              Quantity
            </p>

            <div className="flex h-12 w-36 items-center justify-between border border-[#CFC4B7]">
              <button
                type="button"
                onClick={() => changeQuantity(-1)}
                className="h-full w-12 text-lg transition hover:bg-[#E9E2D8]"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span className="text-sm">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => changeQuantity(1)}
                className="h-full w-12 text-lg transition hover:bg-[#E9E2D8]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Bag */}
          <button
            type="button"
            onClick={handleAddToBag}
            className="mt-9 w-full bg-[#343330] px-8 py-5 text-[10px] uppercase tracking-[0.22em] text-white transition duration-300 hover:bg-[#514E48]"
          >
            {added ? "Added to Bag" : "Add to Bag"}
          </button>

          {added && (
            <Link
              href="/cart"
              className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] underline underline-offset-4"
            >
              View Shopping Bag
            </Link>
          )}

          <p className="mt-5 text-center text-[9px] uppercase tracking-[0.16em] text-[#8D857B]">
            Timeless essentials designed for modern living.
          </p>

          {/* Product Information Accordions */}
          <div className="mt-12 border-t border-[#DED2C3]">
            <div className="border-b border-[#DED2C3]">
              <button
                type="button"
                onClick={() => toggleDetail("description")}
                className="flex w-full items-center justify-between py-5 text-left text-[10px] uppercase tracking-[0.18em]"
              >
                Product Details

                <span className="text-lg">
                  {activeDetail === "description" ? "−" : "+"}
                </span>
              </button>

              {activeDetail === "description" && (
                <p className="pb-5 text-sm leading-7 text-[#81796F]">
                  {product.details}
                </p>
              )}
            </div>

            <div className="border-b border-[#DED2C3]">
              <button
                type="button"
                onClick={() => toggleDetail("material")}
                className="flex w-full items-center justify-between py-5 text-left text-[10px] uppercase tracking-[0.18em]"
              >
                Material & Composition

                <span className="text-lg">
                  {activeDetail === "material" ? "−" : "+"}
                </span>
              </button>

              {activeDetail === "material" && (
                <p className="pb-5 text-sm leading-7 text-[#81796F]">
                  {product.material}
                </p>
              )}
            </div>

            <div className="border-b border-[#DED2C3]">
              <button
                type="button"
                onClick={() => toggleDetail("care")}
                className="flex w-full items-center justify-between py-5 text-left text-[10px] uppercase tracking-[0.18em]"
              >
                Care Instructions

                <span className="text-lg">
                  {activeDetail === "care" ? "−" : "+"}
                </span>
              </button>

              {activeDetail === "care" && (
                <p className="pb-5 text-sm leading-7 text-[#81796F]">
                  {product.care}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 px-5 py-8"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="relative my-auto w-full max-w-md bg-[#F5F1EA] p-7 md:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
              className="absolute right-5 top-5 text-xl text-[#343330]"
            >
              ×
            </button>

            <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
              AVENOR / Fitting Guide
            </p>

            <h2
              id="size-guide-title"
              className="font-serif text-3xl text-[#343330]"
            >
              Find Your Fit.
            </h2>

            <p className="mt-4 text-xs leading-6 text-[#77736D]">
              Use this general size guide as a reference when
              selecting your preferred fit.
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-center text-xs">
                <thead>
                  <tr className="border-b border-[#DED2C3]">
                    <th className="py-3 text-left font-medium">
                      Size
                    </th>
                    <th className="py-3 font-medium">
                      Chest
                    </th>
                    <th className="py-3 font-medium">
                      Waist
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {sizeGuide.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[#DED2C3] text-[#77736D]"
                    >
                      <td className="py-4 text-left text-[#343330]">
                        {row.size}
                      </td>
                      <td className="py-4">
                        {row.chest}
                      </td>
                      <td className="py-4">
                        {row.waist}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-[9px] leading-5 text-[#8D857B]">
              General reference measurements only. Actual product
              measurements may vary.
            </p>

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="mt-7 w-full bg-[#343330] px-6 py-4 text-[9px] uppercase tracking-[0.2em] text-white transition hover:bg-[#514E48]"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#DED2C3] px-5 py-20 md:px-16 md:py-28">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-12 text-center">
              <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#A99A89]">
                You May Also Like
              </p>

              <h2 className="font-serif text-4xl md:text-5xl">
                Complete Your Look.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
              {relatedProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E1D7]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 pt-5">
                    <div>
                      <h3 className="font-serif text-xl">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#8D857B]">
                        {item.description}
                      </p>
                    </div>

                    <p className="pt-1 text-xs">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
