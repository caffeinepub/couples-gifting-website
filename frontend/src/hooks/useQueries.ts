import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product } from '../backend';

// ─── Gift Combos ────────────────────────────────────────────────────────────

export function useGetAllGiftCombos() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['giftCombos'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory('giftCombo');
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddGiftCombo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; description: string; tags: string[]; price: bigint; imageUrl?: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct('giftCombo', params.name, params.description, params.tags, params.price, params.imageUrl ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['giftCombos'] });
    },
  });
}

// ─── Bouquets ────────────────────────────────────────────────────────────────

export function useGetAllBouquets() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['bouquets'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory('bouquet');
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBouquet() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; description: string; tags: string[]; price: bigint; imageUrl?: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct('bouquet', params.name, params.description, params.tags, params.price, params.imageUrl ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bouquets'] });
    },
  });
}

// ─── T-Shirt Types ───────────────────────────────────────────────────────────

export function useGetAllTShirtTypes() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['tShirtTypes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory('tShirt');
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTShirtType() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; description: string; tags: string[]; price: bigint; imageUrl?: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct('tShirt', params.name, params.description, params.tags, params.price, params.imageUrl ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tShirtTypes'] });
    },
  });
}

// ─── Card Occasions ──────────────────────────────────────────────────────────

export function useGetAllCardOccasions() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['cardOccasions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory('card');
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCardOccasion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; description: string; tags: string[]; price: bigint; imageUrl?: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct('card', params.name, params.description, params.tags, params.price, params.imageUrl ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cardOccasions'] });
    },
  });
}

// ─── Name Plates ─────────────────────────────────────────────────────────────

export function useGetAllNamePlates() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['namePlates'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory('namePlate');
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddNamePlate() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; description: string; tags: string[]; price: bigint; imageUrl?: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct('namePlate', params.name, params.description, params.tags, params.price, params.imageUrl ?? null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['namePlates'] });
    },
  });
}

// ─── Custom Order Inquiry ────────────────────────────────────────────────────

export function useSubmitCustomOrderInquiry() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (params: {
      name: string;
      contactNumber: string;
      occasion: string;
      productInterest: string;
      specialMessage: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitCustomOrderInquiry(
        params.name,
        params.contactNumber,
        params.occasion,
        params.productInterest,
        params.specialMessage
      );
    },
  });
}

// ─── Seed Data Hook ──────────────────────────────────────────────────────────

export function useSeedData() {
  const addGiftCombo = useAddGiftCombo();
  const addBouquet = useAddBouquet();
  const addTShirtType = useAddTShirtType();
  const addCardOccasion = useAddCardOccasion();
  const addNamePlate = useAddNamePlate();

  const seedAll = async () => {
    // Gift Combos — benefit-driven descriptions, inclusive of friends & couples
    const combos = [
      {
        name: 'Eternal Love Box',
        description: 'Give someone the feeling of being truly cherished. This curated box includes 12 red roses, artisan chocolates, a hand-poured soy candle, and a handwritten card — perfect for anniversaries, birthdays, or just because they deserve it.',
        tags: ['anniversary', 'romantic', 'premium'],
        price: BigInt(1499),
      },
      {
        name: 'Sweet Beginnings',
        description: 'Celebrate a new friendship, a new chapter, or a budding romance with this charming combo — French macarons, a plush teddy, a personalized mug, and a love letter kit that lets you pour your heart out in your own words.',
        tags: ['friendship', 'new-love', 'cute'],
        price: BigInt(999),
      },
      {
        name: 'Midnight Memories',
        description: 'For the person who means the world to you — best friend, partner, or soulmate. A luxurious set with a stargazing journal, fairy lights, a dried flower bouquet, and a custom photo frame to hold your favorite shared memory.',
        tags: ['luxury', 'best-friend', 'memories'],
        price: BigInt(1899),
      },
      {
        name: 'Cozy Together',
        description: 'Whether it\'s your partner or your closest friend, this warm gift says "I love having you in my life." Matching mugs, a cozy blanket, hot cocoa mix, and a heartfelt greeting card — the perfect comfort gift for any bond.',
        tags: ['cozy', 'friendship', 'homely'],
        price: BigInt(1299),
      },
    ];

    // Bouquets — specific flower types, gifting benefit
    const bouquets = [
      {
        name: 'Crimson Romance',
        description: 'Nothing says "you matter to me" like 24 hand-picked deep red roses arranged with baby\'s breath and fresh eucalyptus, wrapped in satin ribbon. A timeless gesture for a partner, a parent, or a best friend on their special day.',
        tags: ['roses', 'classic', 'romantic'],
        price: BigInt(799),
      },
      {
        name: 'Blush Garden',
        description: 'A dreamy arrangement of pink peonies, blush garden roses, and white lilies — soft, feminine, and utterly enchanting. Gift this to someone whose presence makes every day feel lighter, whether a best friend, sister, or the one you love.',
        tags: ['peonies', 'pink', 'friendship'],
        price: BigInt(999),
      },
      {
        name: 'Wildflower Whisper',
        description: 'A rustic, free-spirited bouquet of sunflowers, lavender, chamomile, and seasonal wildflowers tied with jute twine. Perfect for a friend who loves nature, a birthday surprise, or anyone who appreciates beauty in simple, honest things.',
        tags: ['wildflowers', 'rustic', 'birthday'],
        price: BigInt(649),
      },
    ];

    // T-Shirt Types — what is included, why to gift
    const tshirts = [
      {
        name: 'Custom Print',
        description: 'Turn a photo, inside joke, or shared memory into a wearable keepsake. High-quality digital printing on premium 100% cotton ensures vibrant, wash-proof colors. Ideal for best friend duos, couples, or group gifts that everyone will actually wear.',
        tags: ['print', 'photo', 'best-friends'],
        price: BigInt(599),
      },
      {
        name: 'Name Print',
        description: 'Personalized with a name, initials, or a short phrase in beautiful hand-lettered typography. Give your best friend or partner a tee that\'s unmistakably theirs — a simple, thoughtful gift that shows you paid attention to who they are.',
        tags: ['name', 'personalized', 'typography'],
        price: BigInt(499),
      },
      {
        name: 'Embroidery Design',
        description: 'Elegant hand-embroidered motifs or names stitched with care onto premium fabric. Embroidery lasts a lifetime — making this the gift you choose when you want them to remember this moment every time they open their wardrobe.',
        tags: ['embroidery', 'handmade', 'artisan'],
        price: BigInt(899),
      },
      {
        name: 'Fabric Painting',
        description: 'A one-of-a-kind, hand-painted artwork directly on fabric using professional textile paints. No two pieces are alike — gift this to someone who values art, individuality, and the knowledge that someone spent real time creating something just for them.',
        tags: ['painting', 'handmade', 'unique'],
        price: BigInt(1099),
      },
    ];

    // Card Occasions — inclusive of friendship, clear gifting benefit
    const cards = [
      {
        name: 'Anniversary',
        description: 'Celebrate years of love, laughter, and growing together. This Pinterest-style handcrafted letter is filled with dried flowers, washi tape accents, and space for your most treasured shared memories — a keepsake they\'ll hold onto forever.',
        tags: ['anniversary', 'love', 'keepsake'],
        price: BigInt(299),
      },
      {
        name: "Valentine's Day",
        description: 'Say what words alone can\'t. This romantic handcrafted card is adorned with pressed flowers, gold washi tape, and love poetry — designed to make your person feel seen, chosen, and deeply loved on the most heartfelt day of the year.',
        tags: ['valentine', 'romantic', 'flowers'],
        price: BigInt(249),
      },
      {
        name: 'Birthday',
        description: 'Make their birthday feel like the celebration it deserves to be. A fully personalized card featuring their name, favorite colors, and a heartfelt message written in your words — because a birthday card should feel like a hug on paper.',
        tags: ['birthday', 'celebration', 'personal'],
        price: BigInt(199),
      },
      {
        name: 'Friendship Day',
        description: 'For the friend who has been there through everything — the late nights, the big dreams, and the ordinary Tuesdays. This card is your way of saying "I see you, I value you, and I\'m so glad you\'re in my life." No occasion needed.',
        tags: ['friendship', 'best-friend', 'appreciation'],
        price: BigInt(179),
      },
    ];

    // Name Plates — specific materials, why to gift
    const nameplates = [
      {
        name: 'Floral Lipan Classic',
        description: 'A traditional Lipan art name plate hand-painted on kiln-fired clay with intricate floral motifs and geometric borders in earthy terracotta and 22K gold detailing. Gift this to someone who takes pride in their home — it transforms any door into a statement of identity.',
        tags: ['lipan', 'floral', 'clay'],
        price: BigInt(1299),
      },
      {
        name: 'Mandala Fusion',
        description: 'A stunning fusion of Lipan art and mandala geometry, hand-painted on premium mango wood. The mandala symbolizes wholeness and harmony — making this the perfect housewarming gift or a meaningful present for a friend starting a new chapter.',
        tags: ['mandala', 'wood', 'housewarming'],
        price: BigInt(1599),
      },
      {
        name: 'Peacock Heritage',
        description: 'Majestic peacock motifs in the Lipan art tradition frame the name in vibrant hand-painted colors on premium clay. The peacock represents grace and pride — gift this to someone whose presence lights up every room they walk into.',
        tags: ['peacock', 'heritage', 'premium'],
        price: BigInt(1799),
      },
    ];

    await Promise.all([
      ...combos.map(c => addGiftCombo.mutateAsync(c)),
      ...bouquets.map(b => addBouquet.mutateAsync(b)),
      ...tshirts.map(t => addTShirtType.mutateAsync(t)),
      ...cards.map(c => addCardOccasion.mutateAsync(c)),
      ...nameplates.map(n => addNamePlate.mutateAsync(n)),
    ]);
  };

  return { seedAll };
}
