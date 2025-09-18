import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Sparkles } from 'lucide-react';
import { products } from '@/lib/products';
import ProductCard from '@/components/catalog/product-card';
import { placeholderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const heroImage = placeholderImages.find(p => p.id === "hero-main");

  return (
    <div className="space-y-16 md:space-y-24">
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold drop-shadow-lg">
            Find Your Perfect Pair
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-body drop-shadow-md">
            Explore our curated collection of eyewear and discover frames that perfectly match your style.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/catalog">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center">Featured Eyewear</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="/catalog">
              View All Eyewear
            </Link>
          </Button>
        </div>
      </section>

      <section className="bg-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <Card className="bg-primary text-primary-foreground border-none overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-8 md:p-12">
                <Sparkles className="h-10 w-10 text-accent mb-4" />
                <h2 className="text-3xl md:text-4xl font-headline font-bold">Personalized Recommendations</h2>
                <p className="mt-4 text-lg text-primary-foreground/80">
                  Not sure where to start? Let our AI-powered stylist suggest frames tailored to your unique features and preferences.
                </p>
                <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/recommendations">
                    Get Suggestions <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-64 md:h-full min-h-[250px]">
                <Image
                  src={placeholderImages.find(p => p.id === "recommendations-cta")?.imageUrl || ''}
                  alt="Stylish person wearing glasses"
                  fill
                  className="object-cover"
                  data-ai-hint={placeholderImages.find(p => p.id === "recommendations-cta")?.imageHint}
                />
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
