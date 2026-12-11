
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const articles = [
  {
    category: "STYLE GUIDE",
    title: "The Art of Building a Timeless Wardrobe",
    description:
      "A thoughtful approach to creating a wardrobe that feels effortless, versatile, and distinctly yours.",
    date: "DECEMBER 08, 2026",
    image: "/images/products/01-signature-shirt.jpeg",
  },
  {
    category: "OUR PHILOSOPHY",
    title: "Less, but Better: A Modern Approach to Style",
    description:
      "Discover why considered choices and refined essentials can make everyday dressing more meaningful.",
    date: "DECEMBER 04, 2026",
    image: "/images/products/04-essential-blazer.jpeg",
  },
  {
    category: "WARDROBE ESSENTIALS",
    title: "Everyday Pieces, Endless Possibilities",
    description:
      "Explore the essential pieces that transition effortlessly between occasions and seasons.",
    date: "NOVEMBER 28, 2026",
    image: "/images/products/03-everyday-bag.jpeg",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA] text-[#343330]">
      <AnnouncementBar />
      <Header />

      <section className="px-5 pb-16 pt-20 md:px-16 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 text-center md:mb-20">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A99A89]">
              THE AVENOR JOURNAL
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Stories of Timeless Style.
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#77736D]">
              Thoughts, inspiration, and perspectives on modern living,
              considered design, and the art of everyday dressing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <article key={article.title} className="group">
                <div className="relative mb-7 aspect-[4/5] overflow-hidden bg-[#DED2C3]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#A99A89]">
                    {article.category}
                  </span>
                  <span className="text-[9px] tracking-wider text-[#8B877F]">
                    {article.date}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
                  {article.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#77736D]">
                  {article.description}
                </p>

                <div className="mt-6">
                  <span className="inline-block border-b border-[#343330] pb-1 text-[10px] uppercase tracking-[0.2em]">
                    Coming Soon
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 border-t border-[#DED2C3] pt-16 text-center">
            <p className="font-serif text-3xl md:text-4xl">
              A considered way of living.
            </p>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#77736D]">
              Discover the pieces designed to become part of your everyday.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex bg-[#343330] px-9 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#171717]"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
