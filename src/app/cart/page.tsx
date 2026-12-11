
"use client";

import Image from "next/image";
import Link from "next/link";

import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Page Heading */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 md:px-16 md:pb-16 md:pt-24">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DED2C3] pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              AVENOR / Your Selection
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Shopping Bag.
            </h1>

            <p className="mt-5 text-xs tracking-wide text-[#81796F]">
              Thoughtfully selected pieces for your everyday wardrobe.
            </p>
          </div>

          <p className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]">
            {cartCount} {cartCount === 1 ? "Item" : "Items"}
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-16 md:pb-32">
        {cart.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center py-16 text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Nothing Here Yet
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Your bag is currently empty.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#81796F]">
              Discover timeless essentials designed to move effortlessly
              with your everyday life.
            </p>

            <Link
              href="/shop"
              className="mt-9 inline-block bg-[#343330] px-10 py-5 text-[10px] uppercase tracking-[0.22em] text-white transition duration-300 hover:bg-[#514E48]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px] lg:gap-20">

            {/* Product List */}
            <div>
              <div className="mb-6 hidden grid-cols-[1fr_auto] border-b border-[#DED2C3] pb-4 md:grid">
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#8D857B]">
                  Product Details
                </p>

                <p className="text-[9px] uppercase tracking-[0.22em] text-[#8D857B]">
                  Total
                </p>
              </div>

              <div className="space-y-8">
                {cart.map((item) => (
                  <article
                    key={`${item.id}-${item.size}`}
                    className="grid grid-cols-[112px_1fr] gap-5 border-b border-[#DED2C3] pb-8 sm:grid-cols-[140px_1fr] md:gap-8"
                  >
                    {/* Product Image */}
                    <Link
                      href={`/products/${item.id}`}
                      className="relative aspect-[4/5] overflow-hidden bg-[#DED2C3]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 112px, 140px"
                        className="object-cover transition duration-500 hover:scale-105"
                      />
                    </Link>

                    {/* Product Information */}
                    <div className="flex min-w-0 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              href={`/products/${item.id}`}
                              className="font-serif text-xl leading-tight transition hover:text-[#A99A89] sm:text-2xl"
                            >
                              {item.name}
                            </Link>

                            <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#A99A89]">
                              AVENOR / Essential Collection
                            </p>
                          </div>

                          <p className="shrink-0 text-xs md:hidden">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        <div className="mt-4 space-y-2 text-xs text-[#81796F]">
                          <p>Size: {item.size}</p>

                          <p>
                            Unit Price: ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Quantity and Remove */}
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <div className="flex h-10 items-center border border-[#CFC4B7]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="h-full w-9 text-base transition hover:bg-[#E9E2D8] disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span className="min-w-8 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="h-full w-9 text-base transition hover:bg-[#E9E2D8]"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id, item.size)
                          }
                          className="text-[9px] uppercase tracking-[0.18em] text-[#8D857B] underline underline-offset-4 transition hover:text-[#343330]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Desktop Item Total */}
                    <p className="hidden pt-1 text-sm md:block">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </article>
                ))}
              </div>

              <Link
                href="/shop"
                className="mt-8 inline-block text-[9px] uppercase tracking-[0.2em] text-[#81796F] underline underline-offset-4 transition hover:text-[#343330]"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="h-fit border border-[#DED2C3] bg-[#F8F5EF] p-6 sm:p-8 lg:sticky lg:top-8">
              <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
                AVENOR / Checkout
              </p>

              <h2 className="font-serif text-3xl">
                Order Summary.
              </h2>

              <div className="mt-8 space-y-5 border-b border-[#DED2C3] pb-7">
                <div className="flex justify-between text-xs">
                  <span className="text-[#81796F]">
                    Subtotal ({cartCount} items)
                  </span>

                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between gap-4 text-xs">
                  <span className="text-[#81796F]">
                    Shipping
                  </span>

                  <span className="text-right text-[#81796F]">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em]">
                  Estimated Total
                </span>

                <span className="font-serif text-2xl">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>

              <p className="mt-5 text-[10px] leading-6 text-[#8D857B]">
                Shipping fees and any applicable taxes will be
                calculated during checkout.
              </p>

              <Link
                href="/checkout"
                className="mt-8 block w-full bg-[#343330] px-6 py-5 text-center text-[9px] uppercase tracking-[0.22em] text-white transition duration-300 hover:bg-[#514E48]"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-7 border-t border-[#DED2C3] pt-6 text-center">
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#8D857B]">
                  A Considered Shopping Experience
                </p>

                <p className="mt-3 font-serif text-lg italic text-[#A99A89]">
                  AVENOR — Timeless Essentials
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
