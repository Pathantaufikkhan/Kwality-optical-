'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ShieldCheck, Package, Ruler, ShoppingCart } from 'lucide-react';
import { products } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import VirtualTryOn from '@/components/catalog/virtual-try-on';
import { placeholderImages } from '@/lib/placeholder-images';
import ProductCard from '@/components/catalog/product-card';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { use } from 'react';

// The params object is a promise, so we need to use `use` to unwrap it
const getProduct = (id: string) => products.find((p) => p.id === id);

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    addToCart(product.id);
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  const productImage = placeholderImages.find(p => p.id === product.image);
  const relatedProducts = products.filter(p => p.style === product.style && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="space-y-4 sticky top-24">
          <div className="aspect-video relative w-full bg-gray-100 rounded-lg overflow-hidden border">
             {productImage && (
                <Image
                  src={productImage.imageUrl}
                  alt={product.name}
                  fill
                  className="object-contain"
                  data-ai-hint={productImage.imageHint}
                />
             )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <Badge variant="secondary">{product.style}</Badge>
            <h1 className="text-3xl md:text-4xl font-headline font-bold mt-2">{product.name}</h1>
            <p className="text-2xl font-semibold text-primary mt-2">{formatPrice(product.price)}</p>
          </div>
          
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          <Separator />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><strong className="text-foreground">Brand:</strong> {product.brand}</div>
            <div><strong className="text-foreground">Material:</strong> {product.material}</div>
            <div><strong className="text-foreground">Color:</strong> {product.color}</div>
            <div><strong className="text-foreground">Best for:</strong> {product.faceShape} faces</div>
          </div>
          
          <Separator />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <VirtualTryOn product={product} />
            <Button size="lg" className="w-full" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>

          <div className="border rounded-lg p-4 space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <span>1-Year Warranty Included</span>
            </div>
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-accent" />
              <span>Free Shipping & Returns</span>
            </div>
             <div className="flex items-center gap-3">
              <Ruler className="h-5 w-5 text-accent" />
              <span>Perfect Fit Guarantee</span>
            </div>
          </div>
        </div>
      </div>
      
      {relatedProducts.length > 0 && (
         <div className="mt-16 md:mt-24">
            <h2 className="text-3xl font-headline font-bold text-center">You Might Also Like</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {relatedProducts.map(related => (
                  <ProductCard key={related.id} product={related} />
               ))}
            </div>
         </div>
      )}
    </div>
  );
}
