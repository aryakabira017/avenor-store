
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const sections = [
  {
    title: "1. Information We Collect",
    paragraphs: [
      "When you interact with AVENOR, certain information may be collected to support your shopping experience.",
      "This may include your name, email address, shipping details, contact information, and order-related information that you choose to provide.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    paragraphs: [
      "Information may be used to process orders, provide customer support, improve our website experience, and communicate important updates.",
      "We aim to collect and use information only for purposes relevant to the services being provided.",
    ],
  },
  {
    title: "3. Data Protection",
    paragraphs: [
      "We value the privacy of our customers and aim to handle personal information responsibly.",
      "Appropriate safeguards should be implemented to help protect information against unauthorized access, loss, or misuse.",
    ],
  },
  {
    title: "4. Cookies and Website Experience",
    paragraphs: [
      "Our website may use cookies or similar technologies to support essential website functions and improve browsing experiences.",
      "You can manage cookie preferences through your browser settings where available.",
    ],
  },
  {
    title: "5. Third-Party Services",
    paragraphs: [
      "Some website features may rely on third-party services, such as payment providers, analytics tools, or delivery partners.",
      "Those services may process information according to their own privacy policies and applicable terms.",
    ],
  },
  {
    title: "6. Your Privacy Rights",
    paragraphs: [
      "Depending on applicable laws, you may have rights to request access to, correction of, or deletion of your personal information.",
      "You may contact us with questions or requests relating to your personal information.",
    ],
  },
  {
    title: "7. Changes to This Policy",
    paragraphs: [
      "This Privacy Policy may be updated from time to time to reflect changes in our website, services, or applicable requirements.",
      "Any revised version should be published on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      <section className="px-5 pb-20 pt-20 md:px-16 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              CUSTOMER CARE
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Privacy Policy.
            </h1>

            <p className="mt-6 text-sm leading-7 text-[#77736D]">
              Your privacy matters. Learn how information may be collected,
              used, and protected when interacting with AVENOR.
            </p>

            <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#A99A89]">
              Last updated: December 11, 2026
            </p>
          </div>

          <div className="mx-auto mt-20 max-w-3xl border-t border-[#DED2C3]">
            {sections.map((section) => (
              <section
                key={section.title}
                className="border-b border-[#DED2C3] py-9"
              >
                <h2 className="font-serif text-2xl md:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-8 text-[#77736D]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl bg-[#DED2C3]/40 p-8 md:p-10">
            <h2 className="font-serif text-2xl">
              Have a privacy-related question?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#77736D]">
              Our customer care team is here to help with questions about
              privacy and personal information.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-block border-b border-[#343330] pb-1 text-[10px] uppercase tracking-[0.2em]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
