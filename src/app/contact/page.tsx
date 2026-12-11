
"use client";

import { useState } from "react";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });
  }

  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      {/* Hero */}
      <section className="px-5 py-24 text-center md:px-16 md:py-32">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
          We Are Here to Help
        </p>

        <h1 className="font-serif text-5xl md:text-7xl">
          Get in Touch.
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77736D]">
          Whether you have a question about our collection,
          your order, or simply wish to connect, we would love
          to hear from you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="px-5 pb-24 md:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-16 md:grid-cols-2 md:gap-24">

          {/* Contact Information */}
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Contact Information
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Thoughtful conversations begin here.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#77736D]">
              Our team is here to assist with questions and
              inquiries. Send us a message using the form and
              we will be happy to help.
            </p>

            <div className="mt-12 space-y-8">
              <div className="border-t border-[#DED2C3] pt-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
                  General Inquiries
                </p>

                <p className="text-sm">
                  hello@avenor.com
                </p>
              </div>

              <div className="border-t border-[#DED2C3] pt-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
                  Customer Support
                </p>

                <p className="text-sm">
                  support@avenor.com
                </p>
              </div>

              <div className="border-t border-[#DED2C3] pt-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
                  Response Time
                </p>

                <p className="text-sm">
                  Monday – Friday
                </p>

                <p className="mt-2 text-xs text-[#A99A89]">
                  Within 1–2 business days (concept information).
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              Send Us a Message
            </p>

            <form onSubmit={handleSubmit} className="space-y-7">

              <div>
                <label className="mb-3 block text-[9px] uppercase tracking-[0.2em]">
                  Your Name
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full border-b border-[#A99A89] bg-transparent py-3 text-sm outline-none placeholder:text-[#A99A89] focus:border-[#343330]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[9px] uppercase tracking-[0.2em]">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full border-b border-[#A99A89] bg-transparent py-3 text-sm outline-none placeholder:text-[#A99A89] focus:border-[#343330]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[9px] uppercase tracking-[0.2em]">
                  Subject
                </label>

                <select
                  value={form.subject}
                  onChange={(event) =>
                    setForm({ ...form, subject: event.target.value })
                  }
                  className="w-full border-b border-[#A99A89] bg-[#F5F1EA] py-3 text-sm outline-none"
                >
                  <option>General Inquiry</option>
                  <option>Product Information</option>
                  <option>Order Support</option>
                  <option>Shipping & Delivery</option>
                  <option>Returns & Exchanges</option>
                  <option>Business Collaboration</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-[9px] uppercase tracking-[0.2em]">
                  Your Message
                </label>

                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  placeholder="How can we help you?"
                  className="w-full resize-none border-b border-[#A99A89] bg-transparent py-3 text-sm outline-none placeholder:text-[#A99A89] focus:border-[#343330]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#343330] px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] transition hover:bg-[#A99A89]"
              >
                Send Message
              </button>

              {submitted && (
                <p className="text-center text-sm text-[#77736D]">
                  Thank you for reaching out. Your demo message
                  has been received on this page.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
