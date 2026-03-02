import { Heart, Sparkles, ArrowDown, Users } from 'lucide-react';

export default function Hero() {
  const handleScrollDown = () => {
    const el = document.querySelector('#gift-combos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreClick = () => {
    const el = document.querySelector('#gift-combos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-couple.dim_1400x700.png"
          alt="Heartfelt gifting for every bond"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(40,10,5,0.78) 0%, rgba(60,15,10,0.55) 50%, rgba(80,20,10,0.30) 100%)',
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: 'linear-gradient(to top, oklch(0.98 0.008 60), transparent)',
          }}
        />
      </div>

      {/* Floating decorative hearts */}
      <div className="absolute top-1/4 right-12 opacity-20 animate-float hidden md:block">
        <Heart className="w-8 h-8 fill-current" style={{ color: 'oklch(var(--blush))' }} />
      </div>
      <div className="absolute top-1/3 right-1/4 opacity-15 animate-float hidden md:block" style={{ animationDelay: '1s' }}>
        <Heart className="w-5 h-5 fill-current" style={{ color: 'oklch(var(--blush))' }} />
      </div>
      <div className="absolute bottom-1/3 left-16 opacity-20 animate-float hidden md:block" style={{ animationDelay: '2s' }}>
        <Sparkles className="w-6 h-6" style={{ color: 'oklch(var(--brand-gold))' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          {/* Tag line */}
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8" style={{ backgroundColor: 'oklch(var(--blush))' }} />
            <span
              className="font-script text-lg tracking-wide"
              style={{ color: 'oklch(var(--blush))' }}
            >
              Made with love, gifted with heart
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 text-white">
            Gift the{' '}
            <span
              className="italic"
              style={{ color: 'oklch(0.85 0.10 15)' }}
            >
              Feeling
            </span>
            <br />
            of Being{' '}
            <span
              className="font-script font-normal"
              style={{ color: 'oklch(0.88 0.08 10)' }}
            >
              Loved
            </span>
          </h1>

          {/* Inclusive audience badge */}
          <div className="flex items-center gap-2 mb-5">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold font-body"
              style={{
                backgroundColor: 'rgba(255,235,225,0.15)',
                border: '1px solid rgba(255,235,225,0.30)',
                color: 'rgba(255,235,225,0.95)',
              }}
            >
              <Users className="w-3.5 h-3.5" />
              For Couples · Best Friends · Every Bond That Matters
            </div>
          </div>

          {/* Subheadline */}
          <p
            className="font-body text-base sm:text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
            style={{ color: 'rgba(255,235,225,0.88)' }}
          >
            Handcrafted gifts for the people you love most — from custom bouquets and personalized tees to Lipan art name plates and Pinterest-style letters. Because every meaningful relationship deserves a meaningful gift.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleOrderClick}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lg"
              style={{
                backgroundColor: 'oklch(var(--warm-rose))',
                color: 'oklch(var(--cream))',
              }}
            >
              <Heart className="w-4 h-4 fill-current" />
              Place Custom Order
            </button>
            <button
              onClick={handleExploreClick}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base border-2 transition-all duration-200 hover:-translate-y-1"
              style={{
                borderColor: 'rgba(255,235,225,0.7)',
                color: 'rgba(255,235,225,0.95)',
              }}
            >
              Explore Gifts
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t" style={{ borderColor: 'rgba(255,235,225,0.15)' }}>
            {[
              { value: '500+', label: 'Happy Customers' },
              { value: '6', label: 'Gift Categories' },
              { value: '100%', label: 'Handcrafted' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold text-white">{stat.value}</div>
                <div className="font-body text-sm" style={{ color: 'rgba(255,235,225,0.65)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Scroll down"
      >
        <span className="font-body text-xs text-white">Scroll</span>
        <ArrowDown className="w-4 h-4 text-white animate-bounce" />
      </button>
    </section>
  );
}
