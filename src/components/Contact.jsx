import { Mail, MapPin, Phone } from 'lucide-react';
import InquiryForm from './InquiryForm';

const CONTACT_INFO = [
  {
    label: 'Business Address',
    value: 'Plot 42, Export Promotion Industrial Park, Coimbatore, Tamil Nadu 641014, India',
    icon: MapPin,
  },
  {
    label: 'Export Desk Email',
    value: 'exports@balajiimpex.com',
    href: 'mailto:exports@balajiimpex.com',
    icon: Mail,
  },
  {
    label: 'International Phone',
    value: '+91 422 245 8900',
    href: 'tel:+914222458900',
    icon: Phone,
  },
];

export default function Contact({ selectedCategory, selectedItem }) {
  return (
    <section id="contact" className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Business Information */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#914C1E] font-medium">
                Global Trade Desk
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#002D51] mt-2 mb-4">
                Partner With Balaji Impex
              </h2>
              <p className="text-base sm:text-lg text-[#1A1C1A]/80 leading-relaxed">
                Reach out to our export desk for container pricing, sample dispatches, and
                custom packaging specifications.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-sm bg-[#FAF9F6] border border-[#1A1C1A]/12 text-[#002D51] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#914C1E] font-semibold mb-1">
                        {item.label}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm sm:text-base text-[#1A1C1A] hover:text-[#002D51] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base text-[#1A1C1A]/85 leading-relaxed">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Buyer Inquiry Form */}
          <div className="lg:col-span-7">
            <InquiryForm selectedCategory={selectedCategory} selectedItem={selectedItem} />
          </div>
        </div>
      </div>
    </section>
  );
}
