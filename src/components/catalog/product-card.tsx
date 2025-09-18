'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';

import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn, formatPrice } from '@/lib/utils';
import { useFavorites } from '@/hooks/use-favorites';
import { placeholderImages } from '@/lib/placeholder-images';
import { Badge } from '../ui/badge';

export default function ProductCard({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites();
  const isFavorited = isFavorite(product.id);
  const productImage = placeholderImages.find(p => p.id === product.image);

  return (
    <Card className="group overflow-hidden relative">
      <CardContent className="p-0">
        <Link href={`/catalog/${product.id}`} className="block">
          <div className="aspect-[4/3] relative bg-gray-100">
            {productImage && (
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={productImage.imageHint}
              />
            )}
          </div>
        </Link>
        <div className="p-4 border-t">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-lg leading-tight">
              <Link href={`/catalog/${product.id}`}>{product.name}</Link>
            </h3>
            <span className="font-bold text-primary">{formatPrice(product.price)}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{product.brand}</p>
        </div>
      </CardContent>
      {hydrated && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={cn(
              "h-5 w-5 text-muted-foreground transition-all",
              isFavorited && "fill-destructive text-destructive"
            )}
          />
        </Button>
      )}
    </Card>
  );
}
