import { useState } from 'react';
import { Home, Heart, Sparkles } from 'lucide-react';
import { useGetAllNamePlates } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

function NamePlateSkeleton() {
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

const plateStyles = [
  { bg: 'linear-gradient(135deg, oklch(0.88 0.06 50), oklch(0.82 0.08 35))', textColor: 'oklch(0.25 0.06 30)' },
  { bg: 'linear-gradient(135deg, oklch(0.85 0.08 35), oklch(0.78 0.10 25))', textColor: 'oklch(0.95 0.02 60)' },
  { bg: 'linear-gradient(135deg, oklch(0.82 0.10 25), oklch(0.75 0.12 35))', textColor: 'oklch(0.95 0.02 60)' },
];

export default function NamePlatesSection() {
  const { data: namePlates, isLoading } = useGetAllNamePlates();
  const [previewName, setPreviewName] = useState('');

  const handleOrderClick = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="nameplates"
      className="py-20 md:py-28"
      style={{ backgroundColor: 'oklch(var(--background))' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Traditional Art"
          title="Lipan Art"
          titleHighlight="Name Plates"
          description="Exquisite name plates crafted in the traditional Lipan art style — personalized art for the names you love, perfect for homes, gifting, and housewarming."
          bannerSrc="/assets/generated/nameplate-banner.dim_800x400.png"
          bannerAlt="Lipan art style name plates"
        />

        {/* Name Preview Widget */}
        <div
          className="max-w-lg mx-auto mb-14 rounded-3xl p-6 md:p-8 shadow-warm border border-border/60"
          style={{ background: 'linear-gradient(135deg, oklch(0.96 0.02 50), oklch(0.94 0.03 35))' }}
        >
          <div className="text-center mb-5">
            <span className="font-script text-xl" style={{ color: 'oklch(var(--terracotta))' }}>
              Preview Your Name Plate
            </span>
          </div>

          <div className="mb-5">
            <Label htmlFor="name-preview" className="font-body text-sm font-medium mb-2 block" style={{ color: 'oklch(var(--foreground))' }}>
              Enter your name to preview
            </Label>
            <Input
              id="name-preview"
              value={previewName}
              onChange={(e) => setPreviewName(e.target.value)}
              placeholder="e.g. Priya & Arjun or Riya & Sneha"
              className="rounded-xl border-border/60 font-body"
              style={{ backgroundColor: 'oklch(var(--card))' }}
            />
          </div>

          {/* Preview Display */}
          <div
            className="rounded-2xl p-6 flex flex-col items-center justify-center min-h-24 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, oklch(0.72 0.12 35), oklch(0.62 0.14 25))' }}
          >
            {/* Decorative border pattern */}
            <div
              className="absolute inset-2 rounded-xl border-2 opacity-30"
              style={{ borderColor: 'oklch(0.85 0.10 75)' }}
            />
            <div
              className="absolute inset-3 rounded-xl border opacity-20"
              style={{ borderColor: 'oklch(0.85 0.10 75)' }}
            />

            {/* Decorative corners */}
            <div className="absolute top-3 left-3 text-lg opacity-60">✦</div>
            <div className="absolute top-3 right-3 text-lg opacity-60">✦</div>
            <div className="absolute bottom-3 left-3 text-lg opacity-60">✦</div>
            <div className="absolute bottom-3 right-3 text-lg opacity-60">✦</div>

            <p
              className="font-script text-2xl md:text-3xl font-bold text-center relative z-10 px-4"
              style={{ color: 'oklch(0.92 0.10 75)' }}
            >
              {previewName || 'Your Name Here'}
            </p>
            <p className="font-body text-xs mt-1 opacity-60 relative z-10" style={{ color: 'oklch(0.90 0.05 60)' }}>
              Lipan Art Style
            </p>
          </div>
        </div>

        {/* Name Plate Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => <NamePlateSkeleton key={i} />)}
          </div>
        ) : namePlates && namePlates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {namePlates.map((plate, idx) => {
              const pStyle = plateStyles[idx % plateStyles.length];
              return (
                <div key={Number(plate.id)} className="warm-card group flex flex-col overflow-hidden">
                  {/* Product Image or decorative plate preview */}
                  <div className="relative w-full aspect-[3/2] overflow-hidden">
                    {plate.imageUrl ? (
                      <img
                        src={plate.imageUrl}
                        alt={plate.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center relative"
                        style={{ background: pStyle.bg }}
                      >
                        <div className="absolute inset-3 rounded-lg border opacity-30" style={{ borderColor: 'oklch(0.85 0.10 75)' }} />
                        <div className="absolute top-3 left-3 text-sm opacity-50" style={{ color: 'oklch(0.85 0.10 75)' }}>✦</div>
                        <div className="absolute top-3 right-3 text-sm opacity-50" style={{ color: 'oklch(0.85 0.10 75)' }}>✦</div>
                        <div className="absolute bottom-3 left-3 text-sm opacity-50" style={{ color: 'oklch(0.85 0.10 75)' }}>✦</div>
                        <div className="absolute bottom-3 right-3 text-sm opacity-50" style={{ color: 'oklch(0.85 0.10 75)' }}>✦</div>
                        <span
                          className="font-script text-2xl font-bold relative z-10 px-4 text-center"
                          style={{ color: pStyle.textColor }}
                        >
                          {plate.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-lg font-semibold mb-2" style={{ color: 'oklch(var(--foreground))' }}>
                      {plate.name}
                    </h3>
                    <p className="font-body text-sm leading-relaxed mb-4 flex-1" style={{ color: 'oklch(var(--muted-foreground))' }}>
                      {plate.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {plate.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-xs rounded-full font-body"
                          style={{ borderColor: 'oklch(var(--terracotta) / 0.4)', color: 'oklch(var(--terracotta))' }}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-xl font-bold" style={{ color: 'oklch(var(--terracotta))' }}>
                        ₹{Number(plate.price)}
                      </span>
                      <Home className="w-4 h-4" style={{ color: 'oklch(var(--terracotta))' }} />
                    </div>

                    <button
                      onClick={handleOrderClick}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 w-full"
                      style={{
                        backgroundColor: 'oklch(var(--terracotta))',
                        color: 'oklch(var(--cream))',
                      }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Order / Inquire
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Home className="w-12 h-12 mx-auto mb-4" style={{ color: 'oklch(var(--terracotta))' }} />
            <p className="font-body text-base" style={{ color: 'oklch(var(--muted-foreground))' }}>
              Name plates are being crafted...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
