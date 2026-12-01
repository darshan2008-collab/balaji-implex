import heroTradeImg from '../assets/images/hero-trade.jpg';
import { smoothScrollTo } from '../utils/smoothScroll';

export default function Hero() {
  const scrollToSection = (id) => {
    smoothScrollTo(id);
  };

  return (
    <section
      id="home"
      className="bg-[#FAF9F6] border-b border-[#1A1C1A]/10 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.18em] text-[#914C1E] font-medium">
              International Wholesale &amp; Trade
            </span>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#002D51] leading-[1.12] tracking-tight">
              Premium Global Export &amp; Import – Sourcing the Best for the World.
            </h1>

            <p className="text-base sm:text-lg text-[#1A1C1A]/85 leading-relaxed max-w-xl">
              Delivering export-grade agricultural goods, authentic spices, and fine home
              textiles to wholesale buyers, distributors, and hospitality partners worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('products')}
                className="px-6 py-3.5 bg-[#002D51] text-white font-medium text-sm tracking-wide rounded-sm hover:bg-[#002D51]/90 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#002D51] focus:ring-offset-2"
              >
                View Our Catalog
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3.5 bg-transparent text-[#002D51] border border-[#002D51] font-medium text-sm tracking-wide rounded-sm hover:bg-[#002D51] hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#002D51] focus:ring-offset-2"
              >
                Request Export Quote
              </button>
            </div>
          </div>

          {/* Right Column: 4:3 Export Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#1A1C1A]/10 bg-[#FFFFFF]">
              <img
                src={heroTradeImg}
                alt="International container shipping port and global freight logistics"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
