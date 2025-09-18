'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Camera, Upload, Loader, Sparkles } from 'lucide-react';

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
import { getTryOnImage } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Helper to convert a file to a data URI
const toDataURL = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function VirtualTryOn({ product }: { product: Product }) {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [mode, setMode] = useState<'upload' | 'webcam' | 'ai' | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const productPlaceholder = placeholderImages.find(p => p.id === product.image);

  const handleAiTryOn = async () => {
    if (!productPlaceholder) return;
    setIsLoading(true);
    setGeneratedImage(null);

    const result = await getTryOnImage({ productImage: productPlaceholder.imageUrl });

    setIsLoading(false);
    if (result.success && result.data?.generatedImage) {
      setGeneratedImage(result.data.generatedImage);
    } else {
      toast({
        variant: 'destructive',
        title: 'AI Try-On Failed',
        description: 'Could not generate an image. Please try again.',
      });
      setMode(null);
    }
  };

  const resetState = () => {
    setMode(null);
    setGeneratedImage(null);
    setIsLoading(false);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={(open) => {
        if (!open) resetState();
        setDialogOpen(open);
    }}>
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
            See how these frames look. This is a demo feature using AI.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          {!mode ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <Button variant="outline" onClick={() => { setMode('ai'); handleAiTryOn(); }}>
                <Sparkles className="mr-2 h-4 w-4" /> AI Try-On
              </Button>
              <Button variant="outline" onClick={() => alert("This feature is for demonstration and is not implemented.")}>
                <Upload className="mr-2 h-4 w-4" /> Upload Photo
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full bg-secondary rounded-lg overflow-hidden flex items-center justify-center">
                {isLoading && (
                   <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Loader className="h-8 w-8 animate-spin" />
                    <p className="mt-4">Generating your try-on image...</p>
                  </div>
                )}
                {generatedImage && !isLoading && (
                  <Image
                    src={generatedImage}
                    alt="AI generated virtual try-on"
                    fill
                    className="object-contain"
                  />
                )}
              </div>
              <Button variant="outline" onClick={resetState} className="w-full">
                Back
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
