import { Shirt, Heart, Sparkles } from 'lucide-react';
import { useGetAllTShirtTypes } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

function TShirtCardSkeleton() {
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

const styleIcons = ['🖨️', '✍️', '🧵', '🎨'];
const styleAccents = [
  'oklch(0.62 0.16 12)',
  'oklch(0.60 0.14 35)',
  'oklch(0.72 0.08 340)',
  'oklch(0.72 0.12 75)',
];

export default function TShirtsSection() {
  const { data: tshirts, isLoading } = useGetAllTShirtTypes();

  const handleCustomizeClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="tshirts"
      className="py-20 md:py-28"
      style={{ backgroundColor: 'oklch(var(--background))' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Wear Every Bond"
          title="Personalized"
          titleHighlight="T-Shirts"
          description="From embroidery to fabric painting — wearable memories crafted for couples, best friends, and every bond worth celebrating."
          bannerSrc="/assets/generated/tshirt-banner.dim_800x400.png"
          bannerAlt="Customized t-shirts for couples and friends"
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <TShirtCardSkeleton key={i} />)}
          </div>
        ) : tshirts && tshirts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tshirts.map((tshirt, idx) => (
              <div
                key={Number(tshirt.id)}
                className="warm-card group flex flex-col overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative w-full aspect-[3/2] overflow-hidden">
                  {tshirt.imageUrl ? (
                    <img
                      src={tshirt.imageUrl}
                      alt={tshirt.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center gap-2"
                      style={{ backgroundColor: 'oklch(var(--blush))' }}
                    >
                      <span className="text-5xl">{styleIcons[idx % styleIcons.length]}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Style name */}
                  <div className="mb-2">
                    <span
                      className="inline-block font-script text-base font-semibold"
                      style={{ color: styleAccents[idx % styleAccents.length] }}
                    >
                      {tshirt.name}
                    </span>
                  </div>

                  <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
                    {tshirt.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tshirt.tags.slice(0, 2).map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs rounded-full font-body"
                        style={{ backgroundColor: 'oklch(var(--accent))', color: 'oklch(var(--accent-foreground))' }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-xl font-bold" style={{ color: 'oklch(var(--warm-rose))' }}>
                      ₹{Number(tshirt.price)}
                    </span>
                    <Sparkles className="w-4 h-4" style={{ color: 'oklch(var(--brand-gold))' }} />
                  </div>

                  <button
                    onClick={handleCustomizeClick}
                    className="btn-rose w-full"
                  >
                    <Shirt className="w-3.5 h-3.5" />
                    Customize
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Shirt className="w-12 h-12 mx-auto mb-4" style={{ color: 'oklch(var(--dusty-mauve))' }} />
            <p className="font-body text-base" style={{ color: 'oklch(var(--muted-foreground))' }}>
              T-shirt styles are being crafted...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
