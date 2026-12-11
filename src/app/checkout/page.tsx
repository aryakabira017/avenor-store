
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearCart();
    setSubmitted(true);
  }

  const inputClass =
    "w-full border border-[#DED2C3] bg-transparent px-4 py-4 text-sm text-[#343330] placeholder:text-[#A99A89] outline-none transition focus:border-[#343330]";

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
        <AnnouncementBar />
        <Header />

        <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#DED2C3]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path
                d="M5 12.5L10 17L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A99A89]">
            AVENOR
          </p>

          <h1 className="font-serif text-4xl md:text-6xl">
            Thank You for Your Order.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#77736D]">
            Your demonstration order has been completed successfully.
            Thank you for exploring AVENOR.
          </p>

          <p className="mt-3 text-xs leading-6 text-[#A99A89]">
            Please note: No payment has been processed and no real order has
            been created.
          </p>

          <Link
            href="/shop"
            className="mt-10 inline-block bg-[#343330] px-10 py-5 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#A99A89]"
          >
            Continue Shopping
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-16 md:py-20">
        <div className="border-b border-[#DED2C3] pb-10">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#A99A89]">
            Almost Yours
          </p>

          <h1 className="font-serif text-4xl md:text-6xl">
            Checkout
          </h1>

          <p className="mt-4 text-sm text-[#77736D]">
            Complete your details to review your demonstration order.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="py-24 text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#A99A89]">
              Your Shopping Bag
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Your bag is empty.
            </h2>

            <p className="mt-4 text-sm text-[#77736D]">
              Discover thoughtfully designed essentials for everyday living.
            </p>

            <Link
              href="/shop"
              className="mt-9 inline-block bg-[#343330] px-9 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#A99A89]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid gap-14 pt-12 lg:grid-cols-[1fr_400px] lg:gap-20">
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Contact Information */}
              <section>
                <div className="mb-7 flex items-center gap-4">
                  <span className="text-xs text-[#A99A89]">01</span>
                  <h2 className="font-serif text-2xl md:text-3xl">
                    Contact Information
                  </h2>
                </div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  required
                  className={inputClass}
                />
              </section>

              {/* Shipping Address */}
              <section>
                <div className="mb-7 flex items-center gap-4">
                  <span className="text-xs text-[#A99A89]">02</span>
                  <h2 className="font-serif text-2xl md:text-3xl">
                    Shipping Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      placeholder="First Name"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Last Name"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="address"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      Street Address
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Street address and house number"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="City"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="postalCode"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      Postal Code
                    </label>
                    <input
                      id="postalCode"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="Postal Code"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="country"
                      className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#77736D]"
                    >
                      Country
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      placeholder="Country"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Demo Payment Notice */}
              <section className="border border-[#DED2C3] p-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-5 w-5 text-[#A99A89]"
                      aria-hidden="true"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                      />
                      <path d="M3 10H21" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-xs uppercase tracking-[0.15em]">
                      Demonstration Checkout
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#77736D]">
                      This is a portfolio demonstration. No credit card
                      details are required and no actual payment will be
                      collected.
                    </p>
                  </div>
                </div>
              </section>

              <button
                type="submit"
                className="w-full bg-[#343330] px-8 py-5 text-xs uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#A99A89]"
              >
                Place Demo Order
              </button>

              <p className="text-center text-[11px] leading-6 text-[#A99A89]">
                By continuing, you acknowledge that this is a demonstration
                checkout experience.
              </p>
            </form>

            {/* Order Summary */}
            <aside className="h-fit border border-[#DED2C3] p-6 md:p-8 lg:sticky lg:top-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#A99A89]">
                Your Purchase
              </p>

              <h2 className="font-serif text-2xl md:text-3xl">
                Order Summary
              </h2>

              <div className="mt-8 space-y-7">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4"
                  >
                    <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-[#DED2C3]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 justify-between gap-3">
                      <div>
                        <p className="text-sm">{item.name}</p>
                        <p className="mt-2 text-xs text-[#77736D]">
                          Size: {item.size}
                        </p>
                        <p className="mt-1 text-xs text-[#77736D]">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-[#DED2C3] pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#77736D]">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-[#77736D]">Shipping</span>
                  <span className="text-xs text-[#A99A89]">
                    Calculated separately
                  </span>
                </div>

                <div className="border-t border-[#DED2C3] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.15em]">
                      Estimated Total
                    </span>
                    <span className="font-serif text-2xl">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-3 text-[11px] leading-5 text-[#A99A89]">
                    Shipping and taxes are not included in this
                    demonstration.
                  </p>
                </div>
              </div>

              <Link
                href="/cart"
                className="mt-8 block border border-[#343330] px-5 py-4 text-center text-xs uppercase tracking-[0.15em] transition hover:bg-[#343330] hover:text-white"
              >
                Return to Shopping Bag
              </Link>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
