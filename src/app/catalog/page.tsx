'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/catalog/product-card';
import { products } from '@/lib/products';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const styles = ['All', ...Array.from(new Set(products.map(p => p.style)))];
const materials = ['All', ...Array.from(new Set(products.map(p => p.material)))];
const brands = ['All', ...Array.from(new Set(products.map(p => p.brand)))];

export default function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [style, setStyle] = useState('All');
  const [material, setMaterial] = useState('All');
  const [brand, setBrand] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStyle = style === 'All' || product.style === style;
      const matchMaterial = material === 'All' || product.material === material;
      const matchBrand = brand === 'All' || product.brand === brand;
      return matchSearch && matchStyle && matchMaterial && matchBrand;
    });
  }, [searchTerm, style, material, brand]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Eyewear Collection</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Browse our extensive catalog of high-quality frames. Use the filters to find the perfect pair for you.
        </p>
      </div>

      <div className="sticky top-16 z-40 bg-background/90 backdrop-blur-sm py-4 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-center">
          <div className="relative sm:col-span-2 md:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search frames..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger><SelectValue placeholder="Style" /></SelectTrigger>
            <SelectContent>
              {styles.map(s => <SelectItem key={s} value={s}>{s === 'All' ? 'All Styles' : s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={material} onValueChange={setMaterial}>
            <SelectTrigger><SelectValue placeholder="Material" /></SelectTrigger>
            <SelectContent>
              {materials.map(m => <SelectItem key={m} value={m}>{m === 'All' ? 'All Materials' : m}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={brand} onValueChange={setBrand}>
            <SelectTrigger><SelectValue placeholder="Brand" /></SelectTrigger>
            <SelectContent>
              {brands.map(b => <SelectItem key={b} value={b}>{b === 'All' ? 'All Brands' : b}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Separator className="mt-4"/>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No Frames Found</h2>
          <p className="mt-2 text-muted-foreground">Try adjusting your filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
}
