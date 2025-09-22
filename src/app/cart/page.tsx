'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { useCart } from '@/hooks/use-cart';
import { products } from '@/lib/products';
import { placeholderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { addOrder } from '@/app/actions';
import { auth } from '@/lib/firebase';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart, hydrated } = useCart();
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleCheckout = async () => {
    setIsLoading(true);

    if (!user) {
        toast({
            variant: "destructive",
            title: "Please Login",
            description: "You must be logged in to place an order.",
        });
        router.push('/login');
        setIsLoading(false);
        return;
    }

    const orderData = {
        userId: user.uid,
        customerName: user.displayName || `${user.email}`,
        customerEmail: user.email || '',
        items: cartItems.map(item => {
            const product = products.find(p => p.id === item.productId);
            return {
                productId: item.productId,
                quantity: item.quantity,
                price: product?.price || 0,
                name: product?.name || 'Unknown Product'
            };
        }),
        totalAmount: cartTotal,
    };

    const result = await addOrder(orderData);

    setIsLoading(false);
    if (result.success) {
        toast({
            title: "Order Placed!",
            description: "Thank you for your purchase.",
        });
        clearCart();
        router.push('/dashboard');
    } else {
        toast({
            variant: "destructive",
            title: "Checkout Failed",
            description: result.error || "There was a problem placing your order.",
        });
    }
  };


  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });

  if (!hydrated) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-headline font-bold text-center mb-8">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-6 text-xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/catalog">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartProducts.map(({ product, quantity }) => {
              if (!product) return null;
              const productImage = placeholderImages.find(p => p.id === product.image);
              return (
                <div key={product.id} className="flex items-center gap-4 border p-4 rounded-lg">
                  <div className="relative h-24 w-24 rounded-md overflow-hidden bg-gray-100">
                    {productImage && (
                      <Image
                        src={productImage.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-grow">
                    <Link href={`/catalog/${product.id}`} className="font-semibold text-lg hover:underline">{product.name}</Link>
                    <p className="text-sm text-muted-foreground">{product.brand}</p>
                    <p className="text-lg font-semibold text-primary mt-1">{formatPrice(product.price)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => updateQuantity(product.id, parseInt(e.target.value, 10))}
                      className="w-20 text-center"
                      aria-label={`Quantity for ${product.name}`}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name} from cart`}
                    >
                      <Trash2 className="h-5 w-5 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 border rounded-lg p-6">
              <h2 className="text-2xl font-headline font-semibold">Order Summary</h2>
              <Separator className="my-4" />
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(cartTotal)}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Shipping and taxes calculated at checkout.
              </p>
              <Button size="lg" className="w-full mt-6" onClick={handleCheckout} disabled={isLoading}>
                {isLoading ? "Placing Order..." : "Proceed to Checkout"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
