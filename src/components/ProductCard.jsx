export default function ProductCard({
  category,
  title,
  description,
  additionalDescription,
  items,
  image,
  imageAlt,
  accentColor,
  buttonLabel,
  onInquire,
  onViewDetail,
}) {
  return (
    <article className="bg-[#FFFFFF] border border-[#1A1C1A]/10 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#002D51]/35">
      <div>
        {/* 4:3 Product Image (clickable to view division details) */}
        <button
          type="button"
          onClick={() => onViewDetail(title, null)}
          className="block w-full aspect-[4/3] overflow-hidden bg-[#FAF9F6] border-b border-[#1A1C1A]/10 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#002D51]"
          aria-label={`View ${title} export details`}
        >
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </button>

        {/* Top Category Accent Bar */}
        <div className="h-1 w-full" style={{ backgroundColor: accentColor }} />

        <div className="p-6 sm:p-7">
          <span
            className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
            style={{ color: accentColor }}
          >
            {category}
          </span>

          <h3 className="font-heading text-2xl font-bold text-[#002D51] mt-1.5 mb-2">
            <button
              type="button"
              onClick={() => onViewDetail(title, null)}
              className="text-left hover:underline decoration-[#914C1E]/50 underline-offset-4 cursor-pointer focus:outline-none"
            >
              {title}
            </button>
          </h3>

          <p className="text-sm sm:text-base text-[#1A1C1A]/85 leading-relaxed mb-4">
            {description}
          </p>

          {items && items.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onViewDetail(title, item)}
                  title={`Click to view ${item} export specifications`}
                  className="inline-block font-mono text-[11px] px-2.5 py-1 rounded-sm bg-[#FAF9F6] border border-[#1A1C1A]/12 text-[#1A1C1A]/85 hover:border-[#002D51] hover:text-[#002D51] hover:bg-[#FFFFFF] transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#002D51]"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {additionalDescription && (
            <button
              type="button"
              onClick={() => onViewDetail(title, null)}
              className="text-left text-sm text-[#1A1C1A]/75 leading-relaxed mb-4 hover:text-[#002D51] transition-colors cursor-pointer"
            >
              {additionalDescription}
            </button>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
        <button
          type="button"
          onClick={() => onInquire(title)}
          className="w-full py-3 px-4 text-sm font-medium text-white rounded-sm transition-opacity hover:opacity-90 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2"
          style={{ backgroundColor: accentColor }}
        >
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
