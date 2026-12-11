
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartCount, wishlistCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);


const navigation = [
  { name: "Men", href: "/shop?category=men" },
  { name: "Women", href: "/shop?category=women" },
  { name: "Accessories", href: "/shop?category=accessories" },
  { name: "New Arrivals", href: "/shop?category=new-arrivals" },
];


  return (
    <header className="relative z-50 w-full bg-[#F5F1EA] text-[#343330]">
      <div className="border-b border-[#DED2C3] px-5 py-5 md:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="text-xl md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-[0.2em]"
          >
            AVENOR
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.15em] md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition-colors duration-300 hover:text-[#A99A89]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-3 text-sm md:gap-5">

            {/* Search */}
            <Link
              href="/search"
              aria-label="Search products"
              className="transition hover:text-[#A99A89]"
            >
              ⌕
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="transition hover:text-[#A99A89]"
            >
              ♡
              <span className="ml-1 text-[10px]">
                ({wishlistCount})
              </span>
            </Link>

            {/* Account */}
            <button
              aria-label="Account"
              className="hidden transition hover:text-[#A99A89] sm:block"
            >
              ♙
            </button>

            {/* Shopping Bag */}
            <Link
              href="/cart"
              aria-label="Shopping bag"
              className="text-xs transition hover:text-[#A99A89]"
            >
              Bag ({cartCount})
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="absolute left-0 top-full w-full border-b border-[#DED2C3] bg-[#F5F1EA] px-6 py-8 shadow-lg md:hidden">
          <div className="flex flex-col gap-6 text-xs uppercase tracking-[0.2em]">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="transition-colors hover:text-[#A99A89]"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="border-t border-[#DED2C3] pt-5 transition-colors hover:text-[#A99A89]"
            >
              Wishlist ({wishlistCount})
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
