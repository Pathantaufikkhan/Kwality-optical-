'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, Upload } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Product } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images';

export default function VirtualTryOn({ product }: { product: Product }) {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [mode, setMode] = useState<'upload' | 'webcam' | null>(null);

  const productPlaceholder = placeholderImages.find(p => p.id === product.image);
  const vtoPlaceholder = placeholderImages.find(p => p.id === 'virtual-try-on');

  return (
    <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <Camera className="mr-2 h-5 w-5" />
          Virtual Try-On
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Virtual Try-On: {product.name}</DialogTitle>
          <DialogDescription>
            See how these frames look on you. This is a demo feature.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          {!mode ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button variant="outline" onClick={() => setMode('webcam')}>
                <Camera className="mr-2 h-4 w-4" /> Use Webcam
              </Button>
              <Button variant="outline" onClick={() => setMode('upload')}>
                <Upload className="mr-2 h-4 w-4" /> Upload Photo
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full bg-secondary rounded-lg overflow-hidden">
                {vtoPlaceholder && (
                  <Image
                    src={vtoPlaceholder.imageUrl}
                    alt="Virtual try-on placeholder"
                    fill
                    className="object-cover"
                    data-ai-hint={vtoPlaceholder.imageHint}
                  />
                )}
                {productPlaceholder && (
                  <Image
                    src={productPlaceholder.imageUrl}
                    alt={product.name}
                    width={250}
                    height={120}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-4 opacity-90 drop-shadow-lg"
                    data-ai-hint={productPlaceholder.imageHint}
                  />
                )}
              </div>
              <Button variant="outline" onClick={() => setMode(null)} className="w-full">
                Back
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
