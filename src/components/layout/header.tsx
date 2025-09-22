
'use client';

import Link from 'next/link';
import { Heart, Menu, ShoppingCart, User, LayoutDashboard, UserPlus, LogOut, LogIn } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/layout/logo';
import { useFavorites } from '@/hooks/use-favorites';
import { useCart } from '@/hooks/use-cart';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

const navItems = [
  { href: '/catalog', label: 'Catalog' },
  { href: '/lenses', label: 'Lens Guide' },
  { href: '/recommendations', label: 'Recommendations' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { favorites, hydrated: favoritesHydrated } = useFavorites();
  const { cartCount, hydrated: cartHydrated } = useCart();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push('/');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: "There was an error logging you out. Please try again.",
      });
    }
  };

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-muted-foreground"
      )}
      onClick={() => setMobileMenuOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="p-4">
                  <Logo />
                  <nav className="mt-8 flex flex-col gap-4">
                    {navItems.map((item) => (
                      <NavLink key={item.href} href={item.href}>{item.label}</NavLink>
                    ))}
                    {user && <NavLink href="/dashboard">Dashboard</NavLink>}
                    <NavLink href="/admin">Admin</NavLink>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
        </div>
        
        <div className="flex flex-1 items-center justify-between md:justify-start">
            <div className="md:hidden">
              <Logo />
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm ml-6">
              {navItems.map((item) => (
                <NavLink key={item.href} href={item.href}>{item.label}</NavLink>
              ))}
            </nav>
        </div>

        <div className="flex items-center justify-end gap-2">
           {user && (
            <Button asChild variant="ghost" size="icon">
                <Link href="/dashboard" aria-label="Dashboard">
                <LayoutDashboard className="h-5 w-5" />
                </Link>
            </Button>
           )}
          <Button asChild variant="ghost" size="icon">
            <Link href="/favorites" aria-label="View favorites">
              <Heart className="h-5 w-5 text-muted-foreground" />
              {favoritesHydrated && favorites.length > 0 && (
                <Badge variant="destructive" className="absolute top-2 right-2 h-4 w-4 p-0 flex items-center justify-center text-xs">
                  {favorites.length}
                </Badge>
              )}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="/cart" aria-label="View shopping cart">
              <ShoppingCart className="h-5 w-5 text-muted-foreground" />
              {cartHydrated && cartCount > 0 && (
                <Badge variant="destructive" className="absolute top-2 right-2 h-4 w-4 p-0 flex items-center justify-center text-xs">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          {!isLoading && (
            <>
              {user ? (
                <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
              ) : (
                <>
                  <Button asChild variant="ghost" size="icon">
                    <Link href="/login" aria-label="Login">
                      <LogIn className="h-5 w-5 text-muted-foreground" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/signup">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Sign Up
                    </Link>
                  </Button>
                </>
              )}
            </>
          )}

        </div>
      </div>
    </header>
  );
}
