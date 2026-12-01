export default function MobileNavigation({ isOpen, links, onNavigate }) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      className="md:hidden bg-[#FFFFFF] border-t border-[#1A1C1A]/10 px-4 pt-3 pb-5"
    >
      <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => onNavigate(e, item.href)}
            className="block px-3 py-3 text-base font-medium text-[#1A1C1A] hover:text-[#002D51] hover:bg-[#FAF9F6] rounded-sm transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
