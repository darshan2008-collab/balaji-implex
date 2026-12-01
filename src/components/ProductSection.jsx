import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import { PRODUCT_DETAILS } from '../data/productDetails';
import homeTextilesImg from '../assets/images/home-textiles.jpg';
import spicesImg from '../assets/images/spices.jpg';
import produceImg from '../assets/images/produce.jpg';

const PRODUCT_DIVISIONS = [
  {
    category: 'Division 01',
    title: 'Home Textiles',
    description: 'Premium fabrics for everyday living.',
    items: [
      'Towels',
      'Tablecloths',
      'Napkins',
      'Curtains',
      'Bedsheets',
      'Pillows',
      'Quilts',
      'Duvet Covers (Flat & Fitted)',
    ],
    image: homeTextilesImg,
    imageAlt: 'Export-grade cotton towels, bedsheets, and home textiles',
    accentColor: '#002D51',
    buttonLabel: 'Request Textile Specs',
  },
  {
    category: 'Division 02',
    title: 'Spices',
    description: 'Authentic and flavorful.',
    items: ['Turmeric', 'Chilies', 'Onions'],
    image: spicesImg,
    imageAlt: 'Authentic Indian export spices including turmeric, chilies, and onions',
    accentColor: '#914C1E',
    buttonLabel: 'Request Spice Grades',
  },
  {
    category: 'Division 03',
    title: 'Fruits & Vegetables',
    description: 'Fresh, premium-grade global produce.',
    additionalDescription:
      'Temperature-controlled air and sea shipments sorted to international retail and wholesale sizing standards.',
    items: [],
    image: produceImg,
    imageAlt: 'Fresh export-grade fruits and vegetables packed in wholesale crates',
    accentColor: '#643F05',
    buttonLabel: 'Inquire Seasonal Availability',
  },
];

export default function ProductSection({ onSelectCategory }) {
  const [activeDetail, setActiveDetail] = useState(null);

  const handleViewDetail = (divisionTitle, itemName) => {
    const divisionMeta = PRODUCT_DIVISIONS.find((d) => d.title === divisionTitle);
    const divisionData = PRODUCT_DETAILS[divisionTitle];
    if (!divisionMeta || !divisionData) return;

    if (itemName && divisionData.items[itemName]) {
      const itemData = divisionData.items[itemName];
      setActiveDetail({
        category: divisionTitle,
        title: itemName,
        subtitle: itemData.subtitle,
        description: itemData.description,
        specs: itemData.specs,
        accentColor: divisionMeta.accentColor,
      });
    } else {
      setActiveDetail({
        category: divisionTitle,
        title: divisionTitle,
        subtitle: divisionMeta.description,
        description: divisionData.overview,
        specs: divisionData.specs,
        accentColor: divisionMeta.accentColor,
      });
    }
  };

  const handleRequestQuoteFromModal = (categoryTitle, itemName) => {
    setActiveDetail(null);
    const note = itemName && itemName !== categoryTitle ? itemName : null;
    onSelectCategory(categoryTitle, note);
  };

  return (
    <section
      id="products"
      className="bg-[#FAF9F6] border-b border-[#1A1C1A]/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#914C1E] font-medium">
              3 Core Export Divisions
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#002D51] mt-2 mb-3">
              Our Export Products
            </h2>
            <p className="text-base sm:text-lg text-[#1A1C1A]/80 leading-relaxed">
              Modular wholesale categories tailored for international retail, hospitality, and
              food-service buyers.
            </p>
          </div>

          <div className="inline-flex items-center self-start md:self-auto px-3.5 py-2 bg-[#FFFFFF] border border-[#1A1C1A]/12 rounded-sm">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#002D51] font-medium">
              3 CORE EXPORT DIVISIONS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCT_DIVISIONS.map((division) => (
            <ProductCard
              key={division.title}
              {...division}
              onInquire={(title) => onSelectCategory(title, null)}
              onViewDetail={handleViewDetail}
            />
          ))}
        </div>
      </div>

      <ProductDetailModal
        detail={activeDetail}
        onClose={() => setActiveDetail(null)}
        onRequestQuote={handleRequestQuoteFromModal}
      />
    </section>
  );
}
