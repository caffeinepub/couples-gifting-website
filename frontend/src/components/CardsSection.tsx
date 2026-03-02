import { Mail, Heart, Sparkles } from 'lucide-react';
import { useGetAllCardOccasions } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';
import { Skeleton } from '@/components/ui/skeleton';

function CardSkeleton() {
  return (
    <div className="warm-card overflow-hidden">
      <Skeleton className="w-full aspect-[3/2]" />
      <div className="p-5">
        <Skeleton className="h-5 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-10 w-full rounded-full" />
      </div>
    </div>
  );
}

const occasionStyles = [
  {
    emoji: '💍',
    bg: 'linear-gradient(135deg, oklch(0.95 0.04 15), oklch(0.92 0.06 340))',
    accent: 'oklch(var(--warm-rose))',
  },
  {
    emoji: '💌',
    bg: 'linear-gradient(135deg, oklch(0.95 0.04 340), oklch(0.93 0.03 15))',
    accent: 'oklch(var(--dusty-mauve))',
  },
  {
    emoji: '🎂',
    bg: 'linear-gradient(135deg, oklch(0.96 0.05 75), oklch(0.94 0.04 50))',
    accent: 'oklch(var(--terracotta))',
  },
  {
    emoji: '🤝',
    bg: 'linear-gradient(135deg, oklch(0.95 0.03 60), oklch(0.93 0.04 340))',
    accent: 'oklch(var(--warm-rose))',
  },
];

export default function CardsSection() {
  const { data: occasions, isLoading } = useGetAllCardOccasions();

  const handleOrderClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="cards"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg, oklch(0.96 0.02 340 / 0.3) 0%, oklch(0.97 0.01 60) 100%)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Pinterest-Style"
          title="Letters &"
          titleHighlight="Cards"
          description="Handcrafted letters and cards for every heartfelt occasion — adorned with dried flowers, washi tape, and words that speak to every relationship."
          bannerSrc="/assets/generated/cards-banner.dim_800x400.png"
          bannerAlt="Pinterest-style letters and cards for every occasion"
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : occasions && occasions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {occasions.map((occasion, idx) => {
              const style = occasionStyles[idx % occasionStyles.length];
              return (
                <div
                  key={Number(occasion.id)}
                  className="warm-card group flex flex-col overflow-hidden"
                >
                  {/* Product Image or Pinterest-style preview */}
                  <div className="relative w-full aspect-[3/2] overflow-hidden">
                    {occasion.imageUrl ? (
                      <img
                        src={occasion.imageUrl}
                        alt={occasion.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center gap-2 relative"
                        style={{ background: style.bg }}
                      >
                        <span className="text-5xl">{style.emoji}</span>
                        <span
                          className="font-script text-lg font-semibold"
                          style={{ color: style.accent }}
                        >
                          {occasion.name}
                        </span>
                        {/* Decorative dots */}
                        <div className="absolute top-2 right-3 opacity-30">
                          <Sparkles className="w-4 h-4" style={{ color: style.accent }} />
                        </div>
                        <div className="absolute bottom-2 left-3 opacity-20">
                          <Heart className="w-3 h-3 fill-current" style={{ color: style.accent }} />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-lg font-semibold mb-2" style={{ color: 'oklch(var(--foreground))' }}>
                      {occasion.name}
                    </h3>
                    <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
                      {occasion.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-lg font-bold" style={{ color: 'oklch(var(--warm-rose))' }}>
                        ₹{Number(occasion.price)}
                      </span>
                      <Mail className="w-4 h-4" style={{ color: 'oklch(var(--dusty-mauve))' }} />
                    </div>

                    <button
                      onClick={handleOrderClick}
                      className="btn-rose w-full"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      Customize & Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Mail className="w-12 h-12 mx-auto mb-4" style={{ color: 'oklch(var(--dusty-mauve))' }} />
            <p className="font-body text-base" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Cards are being crafted with love...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
