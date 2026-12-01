import { Globe, Menu, X } from 'lucide-react';
import MobileNavigation from './MobileNavigation';
import { smoothScrollTo } from '../utils/smoothScroll';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ mobileMenuOpen, setMobileMenuOpen }) {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    smoothScrollTo(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#1A1C1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo: Navy blue square + white globe icon + Company name + Tagline */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="Balaji Impex Home"
          >
            <div className="w-11 h-11 bg-[#002D51] rounded-sm flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#002D51]/90">
              <Globe className="w-6 h-6 text-white" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#002D51] leading-none">
                Balaji Impex
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#914C1E] mt-1 leading-none">
                Global Trade Partners
              </span>
            </div>
          </a>

          {/* Desktop Horizontal Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium tracking-wide text-[#1A1C1A] hover:text-[#002D51] transition-colors py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#914C1E] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-sm text-[#002D51] hover:bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#002D51]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        links={NAV_LINKS}
        onNavigate={handleNavClick}
      />
    </header>
  );
}
