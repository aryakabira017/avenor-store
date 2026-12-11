
"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim() || !email.includes("@") || !email.includes(".")) {
      return;
    }

    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="bg-[#343330] px-5 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-[1440px] text-center">

        {/* Section Label */}
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-[#A99A89]" />

          <p className="text-[9px] uppercase tracking-[0.35em] text-[#A99A89]">
            Stay Connected
          </p>

          <span className="h-px w-8 bg-[#A99A89]" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-4xl leading-tight text-[#F5F1EA] md:text-6xl">
          A Little More
          <span className="italic text-[#DED2C3]"> AVENOR.</span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-md text-xs leading-7 text-[#D0C8BC] md:text-sm md:leading-8">
          Be the first to discover new arrivals, thoughtful collections,
          and stories from the world of AVENOR.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-12 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your email address"
            aria-label="Email address"
            required
            className="min-h-[52px] min-w-0 flex-1 border border-[#77736D] bg-transparent px-5 py-4 text-xs text-[#F5F1EA] outline-none placeholder:text-[#A99A89] transition-colors duration-300 focus:border-[#F5F1EA]"
          />

          <button
            type="submit"
            className="min-h-[52px] border border-[#F5F1EA] bg-[#F5F1EA] px-9 py-4 text-[9px] font-medium uppercase tracking-[0.2em] text-[#343330] transition-all duration-300 hover:border-[#DED2C3] hover:bg-[#DED2C3]"
          >
            Subscribe
          </button>
        </form>

        {/* Success Message */}
        {submitted && (
          <p
            role="status"
            className="mt-6 text-xs text-[#DED2C3]"
          >
            Thank you for joining the AVENOR community.
          </p>
        )}

        {/* Disclaimer */}
        <p className="mt-7 text-[9px] leading-6 tracking-wide text-[#A99A89]">
          By subscribing, you agree to receive updates from AVENOR.
        </p>

        {/* Decorative Detail */}
        <div className="mx-auto mt-16 h-px w-12 bg-[#77736D]" />

        <p className="mt-5 text-[8px] uppercase tracking-[0.3em] text-[#A99A89]">
          AVENOR — Timeless Essentials
        </p>

      </div>
    </section>
  );
}
