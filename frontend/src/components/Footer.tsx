import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'lovenest-gifts');

  const navLinks = [
    { label: 'Gift Combos', href: '#gift-combos' },
    { label: 'Bouquets', href: '#bouquets' },
    { label: 'T-Shirts', href: '#tshirts' },
    { label: 'Letters & Cards', href: '#cards' },
    { label: 'Name Plates', href: '#nameplates' },
    { label: 'Order Now', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="py-12 md:py-16 border-t border-border/60"
      style={{ background: 'linear-gradient(180deg, oklch(0.96 0.02 30 / 0.3) 0%, oklch(0.94 0.03 20 / 0.5) 100%)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'oklch(var(--warm-rose))' }}
              >
                <Heart className="w-4 h-4 fill-current" style={{ color: 'oklch(var(--cream))' }} />
              </div>
              <div>
                <div className="font-display font-bold text-xl" style={{ color: 'oklch(var(--deep-rose))' }}>
                  LoveNest Gifts
                </div>
                <div className="font-script text-sm" style={{ color: 'oklch(var(--dusty-mauve))' }}>
                  Gifts with Heart
                </div>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Handcrafted gifts for couples, girlfriends & boyfriends. Every gift is made with love, care, and a personal touch that makes it truly unforgettable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-base mb-4" style={{ color: 'oklch(var(--foreground))' }}>
              Our Collections
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm transition-colors hover:underline"
                    style={{ color: 'oklch(var(--muted-foreground))' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-base mb-4" style={{ color: 'oklch(var(--foreground))' }}>
              Get in Touch
            </h4>
            <div className="space-y-3">
              <p className="font-body text-sm" style={{ color: 'oklch(var(--muted-foreground))' }}>
                💌 Place your custom order through our order form and we'll get back to you within 24 hours.
              </p>
              <p className="font-script text-base" style={{ color: 'oklch(var(--warm-rose))' }}>
                "Every gift tells a love story."
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: 'oklch(var(--border))' }}
        >
          <p className="font-body text-xs" style={{ color: 'oklch(var(--muted-foreground))' }}>
            © {year} LoveNest Gifts. All rights reserved.
          </p>
          <p className="font-body text-xs flex items-center gap-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
            Built with{' '}
            <Heart className="w-3 h-3 fill-current inline" style={{ color: 'oklch(var(--warm-rose))' }} />
            {' '}using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline transition-colors"
              style={{ color: 'oklch(var(--warm-rose))' }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
