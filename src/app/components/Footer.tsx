
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  }

  const linkStyle =
    "transition-colors duration-300 hover:text-[#A99A89]";

  return (
    <footer className="bg-[#343330] px-5 pb-8 pt-16 text-[#F5F1EA] md:px-16 md:pt-20">
      <div className="mx-auto max-w-[1440px]">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 md:grid-cols-5 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="font-serif text-3xl tracking-[0.2em]"
            >
              AVENOR
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#DED2C3]">
              Timeless essentials designed for modern living.
              Thoughtfully created for a more refined everyday wardrobe.
            </p>

            <p className="mt-8 text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
              Less, but better.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.2em] text-[#A99A89]">
              Explore
            </h3>

            <ul className="space-y-4 text-xs">
              <li><Link href="/shop" className={linkStyle}>Shop All</Link></li>
              <li><Link href="/shop?category=men" className={linkStyle}>Men</Link></li>
              <li><Link href="/shop?category=women" className={linkStyle}>Women</Link></li>
              <li><Link href="/shop?category=accessories" className={linkStyle}>Accessories</Link></li>
              <li><Link href="/shop?category=new-arrivals" className={linkStyle}>New Arrivals</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.2em] text-[#A99A89]">
              Customer Care
            </h3>

            <ul className="space-y-4 text-xs">
              <li><Link href="/contact" className={linkStyle}>Contact Us</Link></li>
              <li><Link href="/shipping" className={linkStyle}>Shipping & Delivery</Link></li>
              <li><Link href="/returns" className={linkStyle}>Returns & Exchanges</Link></li>
              <li><Link href="/faq" className={linkStyle}>FAQs</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.2em] text-[#A99A89]">
              About AVENOR
            </h3>

            <ul className="space-y-4 text-xs">
              <li><Link href="/about" className={linkStyle}>Our Story</Link></li>
              <li><Link href="/journal" className={linkStyle}>Journal</Link></li>
              <li><Link href="/privacy" className={linkStyle}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={linkStyle}>Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="grid gap-8 border-b border-white/15 py-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-[#A99A89]">
              Stay Connected
            </p>

            <h3 className="font-serif text-3xl">
              A little more AVENOR.
            </h3>

            <p className="mt-3 max-w-md text-xs leading-7 text-[#DED2C3]">
              Sign up for updates on new collections, thoughtful
              essentials, and stories from AVENOR.
            </p>
          </div>

          <div>
            <form
              onSubmit={handleSubscribe}
              className="flex border-b border-[#A99A89] pb-3"
            >
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                required
                className="min-w-0 flex-1 bg-transparent text-xs text-[#F5F1EA] outline-none placeholder:text-[#A99A89]"
              />

              <button
                type="submit"
                className="ml-4 text-[9px] uppercase tracking-[0.2em] transition hover:text-[#A99A89]"
              >
                Subscribe →
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 text-xs text-[#DED2C3]">
                Thank you for your interest in AVENOR.
              </p>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-x-6 gap-y-4 border-b border-white/15 py-7 text-[9px] uppercase tracking-[0.15em] text-[#A99A89]">
          <Link href="/search" className={linkStyle}>Search</Link>
          <Link href="/wishlist" className={linkStyle}>Wishlist</Link>
          <Link href="/cart" className={linkStyle}>Shopping Bag</Link>
          <Link href="/about" className={linkStyle}>Our Story</Link>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 pt-8 text-[9px] uppercase tracking-[0.15em] text-[#A99A89] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} AVENOR. All Rights Reserved.
          </p>

          <p>
            Timeless Design. Modern Living.
          </p>

          <p>
            Designed with Intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
