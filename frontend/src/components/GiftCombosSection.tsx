import { Gift, Heart } from 'lucide-react';
import { useGetAllGiftCombos } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

function ComboCardSkeleton() {
  return (
    <div className="warm-card overflow-hidden">
      <Skeleton className="w-full aspect-[3/2]" />
      <div className="p-6">
        <Skeleton className="h-5 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-4" />
        <div className="flex gap-2 mb-4">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-10 w-full rounded-full" />
      </div>
    </div>
  );
}

const comboEmojis = ['🎁', '💝', '✨', '🌹'];

export default function GiftCombosSection() {
  const { data: combos, isLoading } = useGetAllGiftCombos();

  const handleOrderClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="gift-combos" className="py-20 md:py-28" style={{ backgroundColor: 'oklch(var(--background))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="For Every Bond You Cherish"
          title="Curated Gift"
          titleHighlight="Combos"
          description="Thoughtfully assembled gift sets for couples, best friends, and everyone in between — each combo tells a unique story of your bond."
          bannerSrc="/assets/generated/combo-banner.dim_800x400.png"
          bannerAlt="Curated gift combos for every relationship"
        />

        {/* Friendship badge */}
        <div className="flex justify-center mb-10 -mt-4">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-body font-medium"
            style={{
              backgroundColor: 'oklch(var(--blush))',
              color: 'oklch(var(--deep-rose))',
            }}
          >
            <span>💛</span>
            <span>Perfect for Couples, Best Friends &amp; Friendship Day</span>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <ComboCardSkeleton key={i} />)}
          </div>
        ) : combos && combos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {combos.map((combo, idx) => (
              <div key={Number(combo.id)} className="warm-card group flex flex-col overflow-hidden">
                {/* Product Image */}
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-blush/30">
                  {combo.imageUrl ? (
                    <img
                      src={combo.imageUrl}
                      alt={combo.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center gap-2"
                      style={{ backgroundColor: 'oklch(var(--blush))' }}
                    >
                      <span className="text-5xl">{comboEmojis[idx % comboEmojis.length]}</span>
                    </div>
                  )}
                  {/* Top accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ background: 'linear-gradient(to right, oklch(var(--warm-rose)), oklch(var(--dusty-mauve)))' }}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-semibold mb-2" style={{ color: 'oklch(var(--foreground))' }}>
                    {combo.name}
                  </h3>
                  <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
                    {combo.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {combo.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs rounded-full font-body"
                        style={{ backgroundColor: 'oklch(var(--blush))', color: 'oklch(var(--deep-rose))' }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-xl font-bold" style={{ color: 'oklch(var(--warm-rose))' }}>
                      ₹{Number(combo.price)}
                    </span>
                  </div>

                  <button
                    onClick={handleOrderClick}
                    className="btn-rose w-full group-hover:shadow-warm transition-all"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    Customize & Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Gift className="w-12 h-12 mx-auto mb-4" style={{ color: 'oklch(var(--dusty-mauve))' }} />
            <p className="font-body text-base" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Gift combos are being lovingly prepared...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
