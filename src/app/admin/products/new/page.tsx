
'use client'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { products } from "@/lib/products"

const styles = Array.from(new Set(products.map(p => p.style)));
const materials = Array.from(new Set(products.map(p => p.material)));
const colors = Array.from(new Set(products.map(p => p.color)));
const brands = Array.from(new Set(products.map(p => p.brand)));
const faceShapes = Array.from(new Set(products.map(p => p.faceShape)));


export default function NewProductPage() {
  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
            <div className="flex items-center gap-4">
                <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                    Add New Product
                </h1>
                <div className="hidden items-center gap-2 md:ml-auto md:flex">
                    <Button variant="outline" size="sm">
                        Discard
                    </Button>
                    <Button size="sm">Save Product</Button>
                </div>
            </div>
            <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Product Details</CardTitle>
                            <CardDescription>
                                Fill in the details for your new product.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-6">
                                <div className="grid gap-3">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                    id="name"
                                    type="text"
                                    className="w-full"
                                    defaultValue=""
                                    placeholder="e.g. The Voyager"
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                    id="description"
                                    defaultValue=""
                                    placeholder="A short description of the product."
                                    />
                                </div>
                                 <div className="grid gap-3">
                                    <Label htmlFor="price">Price</Label>
                                    <Input
                                    id="price"
                                    type="number"
                                    className="w-full"
                                    defaultValue=""
                                    placeholder="99.99"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Product Attributes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-6 sm:grid-cols-2">
                                 <div className="grid gap-3">
                                    <Label htmlFor="style">Style</Label>
                                    <Select>
                                        <SelectTrigger id="style" aria-label="Select style">
                                            <SelectValue placeholder="Select style" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                 <div className="grid gap-3">
                                    <Label htmlFor="material">Material</Label>
                                    <Select>
                                        <SelectTrigger id="material" aria-label="Select material">
                                            <SelectValue placeholder="Select material" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {materials.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                 <div className="grid gap-3">
                                    <Label htmlFor="color">Color</Label>
                                    <Select>
                                        <SelectTrigger id="color" aria-label="Select color">
                                            <SelectValue placeholder="Select color" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                 <div className="grid gap-3">
                                    <Label htmlFor="brand">Brand</Label>
                                    <Select>
                                        <SelectTrigger id="brand" aria-label="Select brand">
                                            <SelectValue placeholder="Select brand" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {brands.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="faceShape">Best For Face Shape</Label>
                                    <Select>
                                        <SelectTrigger id="faceShape" aria-label="Select face shape">
                                            <SelectValue placeholder="Select face shape" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {faceShapes.map(fs => <SelectItem key={fs} value={fs}>{fs}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                 <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                    <Card className="overflow-hidden">
                        <CardHeader>
                            <CardTitle>Product Image</CardTitle>
                            <CardDescription>
                                Upload an image for the product.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="grid gap-2">
                             <Label htmlFor="product-image-upload" className="cursor-pointer">
                                <div className="border-2 border-dashed border-muted-foreground/50 rounded-lg aspect-square flex items-center justify-center text-center p-4">
                                  <div className="text-muted-foreground">
                                    <p className="font-semibold">Click to upload</p>
                                    <p className="text-xs">or drag and drop</p>
                                    <p className="text-xs mt-2">PNG, JPG, GIF up to 10MB</p>
                                  </div>
                                </div>
                              </Label>
                              <Input id="product-image-upload" type="file" className="sr-only" />
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
             <div className="flex items-center justify-center gap-2 md:hidden">
                <Button variant="outline" size="sm">
                Discard
                </Button>
                <Button size="sm">Save Product</Button>
            </div>
        </div>
    </main>
  );
}
