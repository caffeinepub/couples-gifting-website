import { useState } from 'react';
import { Sparkles, Loader2, X } from 'lucide-react';
import { useSeedData, useGetAllGiftCombos } from '../hooks/useQueries';

export default function SeedDataBanner() {
  const { data: combos, isLoading } = useGetAllGiftCombos();
  const { seedAll } = useSeedData();
  const [seeding, setSeeding] = useState(false);
  const [done, setDone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Only show if no data and not loading
  if (isLoading || dismissed || done || (combos && combos.length > 0)) return null;

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedAll();
      setDone(true);
    } catch (err) {
      console.error('Seeding failed:', err);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4 rounded-2xl shadow-warm-lg border border-border/60 p-4 flex items-center gap-4"
      style={{ backgroundColor: 'oklch(var(--card))' }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: 'oklch(var(--blush))' }}
      >
        <Sparkles className="w-5 h-5" style={{ color: 'oklch(var(--warm-rose))' }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm font-semibold" style={{ color: 'oklch(var(--foreground))' }}>
          Load Sample Products
        </p>
        <p className="font-body text-xs" style={{ color: 'oklch(var(--muted-foreground))' }}>
          Populate the store with sample gift items
        </p>
      </div>
      <button
        onClick={handleSeed}
        disabled={seeding}
        className="btn-rose text-xs px-4 py-2 flex-shrink-0 disabled:opacity-60"
      >
        {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Load'}
      </button>
      <button
        onClick={() => setDismissed(true)}
        className="p-1 rounded-lg hover:bg-accent/60 transition-colors flex-shrink-0"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" style={{ color: 'oklch(var(--muted-foreground))' }} />
      </button>
    </div>
  );
}
