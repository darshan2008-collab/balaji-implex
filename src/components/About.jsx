import { BadgeCheck, Handshake, Truck } from 'lucide-react';

const ABOUT_CARDS = [
  {
    title: 'QUALITY STANDARDS',
    icon: BadgeCheck,
    description:
      'Every textile lot and agricultural shipment undergoes multi-stage inspection, moisture testing, and phytosanitary compliance prior to dispatch.',
  },
  {
    title: 'GLOBAL SOURCING',
    icon: Handshake,
    description:
      'Direct partnerships with verified weaving mills, spice farms, and cold-chain packhouses ensure consistent grade and competitive wholesale pricing.',
  },
  {
    title: 'RELIABLE DELIVERY',
    icon: Truck,
    description:
      'Streamlined customs documentation, sea and air freight coordination, and flexible FOB/CIF terms keep your supply chain on schedule.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#FFFFFF] border-b border-[#1A1C1A]/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#914C1E] font-medium">
            Why Partner With Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#002D51] mt-2 mb-4">
            About Balaji Impex
          </h2>
          <p className="text-base sm:text-lg text-[#1A1C1A]/80 leading-relaxed">
            Balaji Impex connects certified producers and textile mills with international B2B
            buyers across North America, Europe, the Middle East, and Asia-Pacific.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ABOUT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-[#FAF9F6] border border-[#1A1C1A]/10 rounded-sm p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#002D51]/30"
              >
                <div>
                  <div className="w-11 h-11 rounded-sm bg-[#002D51]/10 text-[#002D51] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#002D51] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#1A1C1A]/80 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
