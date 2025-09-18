'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { products } from '@/lib/products';
import { type SuggestFramesOutput } from '@/ai/flows/personalized-frame-suggestions';

const faceShapes = Array.from(new Set(products.map(p => p.faceShape)));
const styles = Array.from(new Set(products.map(p => p.style)));
const colors = Array.from(new Set(products.map(p => p.color)));
const materials = Array.from(new Set(products.map(p => p.material)));
const brands = Array.from(new Set(products.map(p => p.brand)));

const formSchema = z.object({
  faceShape: z.string().min(1, 'Please select your face shape.'),
  stylePreference: z.string().min(1, 'Please select your style preference.'),
  colorPreference: z.string().optional(),
  materialPreference: z.string().optional(),
  brandPreference: z.string().optional(),
  occasion: z.string().optional(),
});

type RecommendationFormProps = {
  onGetSuggestions: (data: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
};

export function RecommendationForm({ onGetSuggestions, isLoading }: RecommendationFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        faceShape: '',
        stylePreference: '',
        colorPreference: '',
        materialPreference: '',
        brandPreference: '',
        occasion: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onGetSuggestions(values);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Find Your Match</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="faceShape"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Face Shape</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your face shape" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {faceShapes.map(shape => <SelectItem key={shape} value={shape}>{shape}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormDescription>This helps us find flattering frames.</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="stylePreference"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Style Preference</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your preferred style" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {styles.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormDescription>What's your aesthetic?</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>

            <p className="text-sm font-medium text-muted-foreground pt-4">Optional Preferences</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="colorPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Color</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger><SelectValue placeholder="Any Color" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {colors.map(color => <SelectItem key={color} value={color}>{color}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="materialPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Material</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger><SelectValue placeholder="Any Material" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {materials.map(material => <SelectItem key={material} value={material}>{material}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="brandPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Brand</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger><SelectValue placeholder="Any Brand" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {brands.map(brand => <SelectItem key={brand} value={brand}>{brand}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="occasion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Occasion</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Everyday, Sports, Formal" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? 'Getting Suggestions...' : 'Get Suggestions'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
