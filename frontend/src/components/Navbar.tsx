import { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Gift Combos', href: '#gift-combos' },
  { label: 'Bouquets', href: '#bouquets' },
  { label: 'T-Shirts', href: '#tshirts' },
  { label: 'Letters & Cards', href: '#cards' },
  { label: 'Name Plates', href: '#nameplates' },
  { label: 'Order Now', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-card/95 backdrop-blur-md shadow-warm border-b border-border/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'oklch(var(--warm-rose))' }}>
              <Heart className="w-4 h-4 fill-current" style={{ color: 'oklch(var(--cream))' }} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg" style={{ color: 'oklch(var(--deep-rose))' }}>
                LoveNest
              </span>
              <span className="font-script text-xs" style={{ color: 'oklch(var(--dusty-mauve))' }}>
                Gifts with Heart
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.label === 'Order Now' ? (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="btn-rose ml-4 text-sm"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    {link.label}
                  </button>
                </li>
              ) : (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="px-3 py-2 text-sm font-body font-medium rounded-lg transition-all duration-200 hover:bg-accent/60"
                    style={{ color: 'oklch(var(--foreground))' }}
                  >
                    {link.label}
                  </button>
                </li>
              )
            )}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors hover:bg-accent/60"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-5 h-5" style={{ color: 'oklch(var(--warm-rose))' }} />
            ) : (
              <Menu className="w-5 h-5" style={{ color: 'oklch(var(--warm-rose))' }} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-card/98 backdrop-blur-md border-t border-border/50 py-4 px-2 rounded-b-2xl shadow-warm-lg">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      link.label === 'Order Now'
                        ? 'font-semibold'
                        : 'hover:bg-accent/60'
                    }`}
                    style={
                      link.label === 'Order Now'
                        ? { backgroundColor: 'oklch(var(--warm-rose))', color: 'oklch(var(--cream))' }
                        : { color: 'oklch(var(--foreground))' }
                    }
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
