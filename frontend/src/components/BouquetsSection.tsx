import { Flower2, Heart } from 'lucide-react';
import { useGetAllBouquets } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

function BouquetCardSkeleton() {
  return (
    <div className="warm-card overflow-hidden">
      <Skeleton className="w-full aspect-[3/2]" />
      <div className="p-6">
        <Skeleton className="h-5 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-4" />
        <Skeleton className="h-10 w-full rounded-full" />
      </div>
    </div>
  );
}

const bouquetEmojis = ['🌹', '🌸', '🌻'];
const bouquetColors = [
  { bg: 'oklch(0.95 0.04 15)', border: 'oklch(0.85 0.08 15)' },
  { bg: 'oklch(0.95 0.03 340)', border: 'oklch(0.85 0.06 340)' },
  { bg: 'oklch(0.96 0.05 75)', border: 'oklch(0.88 0.08 75)' },
];

export default function BouquetsSection() {
  const { data: bouquets, isLoading } = useGetAllBouquets();

  const handleOrderClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="bouquets"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg, oklch(0.96 0.015 340 / 0.4) 0%, oklch(0.98 0.008 60) 100%)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Fresh & Fragrant"
          title="Handcrafted"
          titleHighlight="Bouquets"
          description="Each bouquet is arranged with care and wrapped with love — a fragrant expression of your feelings for every special someone in your life."
          bannerSrc="/assets/generated/bouquet-banner.dim_800x400.png"
          bannerAlt="Beautiful handcrafted bouquets"
        />

        {/* Floral divider accent */}
        <div className="flex justify-center mb-10">
          <img
            src="/assets/generated/divider-accent.dim_600x80.png"
            alt="Floral divider"
            className="max-w-xs md:max-w-sm opacity-70"
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => <BouquetCardSkeleton key={i} />)}
          </div>
        ) : bouquets && bouquets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bouquets.map((bouquet, idx) => {
              const colors = bouquetColors[idx % bouquetColors.length];
              return (
                <div
                  key={Number(bouquet.id)}
                  className="warm-card group flex flex-col overflow-hidden"
                >
                  {/* Product Image */}
                  <div className="relative w-full aspect-[3/2] overflow-hidden">
                    {bouquet.imageUrl ? (
                      <img
                        src={bouquet.imageUrl}
                        alt={bouquet.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-6xl"
                        style={{ backgroundColor: colors.bg, borderBottom: `1px solid ${colors.border}` }}
                      >
                        {bouquetEmojis[idx % bouquetEmojis.length]}
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-semibold mb-2" style={{ color: 'oklch(var(--foreground))' }}>
                      {bouquet.name}
                    </h3>
                    <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
                      {bouquet.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {bouquet.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-xs rounded-full font-body"
                          style={{ borderColor: 'oklch(var(--dusty-mauve) / 0.5)', color: 'oklch(var(--warm-rose))' }}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-xl font-bold" style={{ color: 'oklch(var(--warm-rose))' }}>
                        ₹{Number(bouquet.price)}
                      </span>
                      <Flower2 className="w-5 h-5" style={{ color: 'oklch(var(--dusty-mauve))' }} />
                    </div>

                    <button
                      onClick={handleOrderClick}
                      className="btn-outline-rose w-full"
                    >
                      <Heart className="w-3.5 h-3.5" />
                      Order Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Flower2 className="w-12 h-12 mx-auto mb-4" style={{ color: 'oklch(var(--dusty-mauve))' }} />
            <p className="font-body text-base" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Bouquets are being arranged with love...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
