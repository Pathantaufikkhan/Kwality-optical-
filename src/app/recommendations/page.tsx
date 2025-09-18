'use client';

import { useState } from 'react';
import { type z } from 'zod';
import { RecommendationForm } from '@/components/recommendations/recommendation-form';
import { getFrameSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { type SuggestFramesOutput } from '@/ai/flows/personalized-frame-suggestions';
import { products } from '@/lib/products';
import ProductCard from '@/components/catalog/product-card';
import { Loader, Sparkles, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RecommendationsPage() {
  const [suggestions, setSuggestions] = useState<SuggestFramesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async (data: any) => {
    setIsLoading(true);
    setSuggestions(null);
    const result = await getFrameSuggestions(data);
    setIsLoading(false);

    if (result.success && result.data) {
      setSuggestions(result.data);
      toast({
        title: 'Suggestions Ready!',
        description: 'We\'ve found some frames you might like.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not get suggestions.',
      });
    }
  };

  const suggestedProducts = suggestions ? products.filter(p => suggestions.suggestedFrames.includes(p.name)) : [];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <Wand2 className="mx-auto h-12 w-12 text-accent" />
        <h1 className="text-4xl md:text-5xl font-headline font-bold mt-4">Personalized Stylist</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Answer a few questions and our AI-powered stylist will recommend the perfect frames for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <RecommendationForm onGetSuggestions={handleGetSuggestions} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-1 space-y-8 sticky top-24">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-accent" />
                <span className="font-headline">Your Results</span>
              </CardTitle>
              <CardDescription>Frames recommended just for you will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                  <Loader className="h-8 w-8 animate-spin" />
                  <p className="mt-4">Analyzing your preferences...</p>
                </div>
              )}
              {!isLoading && suggestions && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Stylist's Reasoning:</h4>
                    <p className="text-sm text-muted-foreground italic mt-1">"{suggestions.reasoning}"</p>
                  </div>
                  {suggestedProducts.length > 0 ? (
                    <div className="space-y-4">
                      {suggestedProducts.map(product => (
                        <div key={product.id} className="border-b last:border-b-0 pb-2">
                          <ProductCard product={product} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-center text-muted-foreground pt-4">We couldn't find exact matches, but feel free to browse our full catalog!</p>
                  )}
                </div>
              )}
               {!isLoading && !suggestions && (
                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground text-center">
                  <p>Your personalized recommendations will show up here once you submit the form.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
