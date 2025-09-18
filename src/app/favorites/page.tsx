'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/use-favorites';
import { products } from '@/lib/products';
import ProductCard from '@/components/catalog/product-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function FavoritesPage() {
  const { favorites, hydrated } = useFavorites();
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Your Favorites</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A collection of frames you've saved. Ready to take a closer look?
        </p>
      </div>

      {hydrated && favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-6 text-xl font-semibold">Your favorites list is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Browse our collection and tap the heart icon to save your favorite frames.
          </p>
          <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/catalog">Explore Catalog</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
