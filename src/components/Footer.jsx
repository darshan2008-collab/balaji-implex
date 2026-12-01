import { Globe } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    smoothScrollTo(href);
  };

  return (
    <footer className="bg-[#002D51] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-white" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold tracking-tight leading-none">
                Balaji Impex
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 mt-1 leading-none">
                Global Trade Partners
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 sm:gap-8" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm text-white/85 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>&copy; 2026 Balaji Impex. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.12em]">
            Export-Grade Textiles, Spices &amp; Produce
          </p>
        </div>
      </div>
    </footer>
  );
}
