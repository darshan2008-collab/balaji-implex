import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function ProductDetailModal({ detail, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!detail) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [detail, onClose]);

  if (!detail) return null;

  const { category, title, subtitle, description, specs, accentColor } = detail;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1C1A]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFFFFF] border border-[#1A1C1A]/15 rounded-sm overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full" style={{ backgroundColor: accentColor }} />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span
                className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
                style={{ color: accentColor }}
              >
                {category}
              </span>
              <h3
                id="product-detail-title"
                className="font-heading text-2xl sm:text-3xl font-bold text-[#002D51] mt-1"
              >
                {title}
              </h3>
              {subtitle && (
                <p className="text-sm font-medium text-[#914C1E] mt-0.5">{subtitle}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-2 rounded-sm text-[#1A1C1A]/70 hover:text-[#002D51] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-[#1A1C1A]/85 leading-relaxed mb-6">
            {description}
          </p>

          <div className="bg-[#FAF9F6] border border-[#1A1C1A]/10 rounded-sm p-4 sm:p-5 mb-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#002D51] font-semibold mb-3">
              Export Specifications
            </h4>
            <dl className="divide-y divide-[#1A1C1A]/10">
              {specs.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-sm"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#1A1C1A]/65 shrink-0">
                    {row.label}
                  </dt>
                  <dd className="text-[#1A1C1A] font-medium sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#1A1C1A] border border-[#1A1C1A]/20 rounded-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote(category, title)}
              className="px-5 py-2.5 text-sm font-medium text-white rounded-sm inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: accentColor }}
            >
              Request Export Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
