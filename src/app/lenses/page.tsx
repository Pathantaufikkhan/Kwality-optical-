import Image from 'next/image';
import { lenses } from '@/lib/lenses';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CheckCircle } from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';

export default function LensesPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Lens Guide</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Understanding your lens options is key to perfect vision. Explore our guide to find the best lenses for your lifestyle and prescription needs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {lenses.map((lens) => {
              const lensImage = placeholderImages.find(p => p.id === lens.image);
              return (
              <AccordionItem key={lens.id} value={`item-${lens.id}`}>
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  {lens.name}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-3 gap-6 pt-2">
                    <div className="md:col-span-2 space-y-4">
                      <p className="text-muted-foreground">{lens.description}</p>
                      <h4 className="font-semibold">Key Benefits:</h4>
                      <ul className="space-y-2">
                        {lens.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative aspect-video w-full h-auto rounded-lg overflow-hidden">
                      {lensImage && (
                        <Image
                          src={lensImage.imageUrl}
                          alt={lens.name}
                          fill
                          className="object-cover"
                          data-ai-hint={lensImage.imageHint}
                        />
                      )}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            )})}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
