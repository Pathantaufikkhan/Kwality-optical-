
'use client'

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";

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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addProduct } from "@/app/actions";
import { products } from "@/lib/products";

const styles = Array.from(new Set(products.map(p => p.style)));
const materials = Array.from(new Set(products.map(p => p.material)));
const colors = Array.from(new Set(products.map(p => p.color)));
const brands = Array.from(new Set(products.map(p => p.brand)));
const faceShapes = Array.from(new Set(products.map(p => p.faceShape)));

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  style: z.enum(["Classic", "Modern", "Bold", "Retro"]),
  material: z.enum(["Metal", "Plastic", "Wood", "Acetate"]),
  color: z.enum(["Black", "Silver", "Brown", "Gold", "Tortoise"]),
  brand: z.string().min(1, "Brand is required"),
  faceShape: z.enum(["Round", "Oval", "Square", "Heart"]),
});


export default function NewProductPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            description: "",
            price: 0,
            style: "Modern",
            material: "Metal",
            color: "Black",
            brand: "",
            faceShape: "Oval",
        },
    });

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        // NOTE: Image upload to a backend/CDN is not implemented.
        // The selected image is in `imageFile`, but we are not using it.
        const result = await addProduct(values);
        if (result.success) {
            toast({
                title: "Product Added",
                description: "The new product has been added successfully.",
            });
            router.push("/admin/products");
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: result.error,
            });
        }
    };


  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                    <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                        Add New Product
                    </h1>
                    <div className="hidden items-center gap-2 md:ml-auto md:flex">
                        <Button variant="outline" size="sm" type="button" onClick={() => router.back()}>
                            Discard
                        </Button>
                        <Button size="sm" type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? "Saving..." : "Save Product"}
                        </Button>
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
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g. The Voyager" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="description"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Description</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="A short description of the product." {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="price"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Price</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="99.99" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Product Attributes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6 sm:grid-cols-2">
                                     <FormField
                                        control={form.control}
                                        name="style"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Style</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger><SelectValue placeholder="Select style" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="material"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Material</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger><SelectValue placeholder="Select material" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {materials.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="color"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Color</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger><SelectValue placeholder="Select color" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="brand"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Brand</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger><SelectValue placeholder="Select brand" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {brands.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="faceShape"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Best For Face Shape</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger><SelectValue placeholder="Select face shape" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {faceShapes.map(fs => <SelectItem key={fs} value={fs}>{fs}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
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
                                    <div className="border-2 border-dashed border-muted-foreground/50 rounded-lg aspect-square flex items-center justify-center text-center p-4 relative">
                                        {imagePreview ? (
                                            <Image src={imagePreview} alt="Product preview" fill className="object-contain" />
                                        ) : (
                                            <div className="text-muted-foreground flex flex-col items-center">
                                                <Upload className="h-8 w-8 mb-2" />
                                                <p className="font-semibold">Click to upload</p>
                                                <p className="text-xs">or drag and drop</p>
                                            </div>
                                        )}
                                    </div>
                                </Label>
                                <Input id="product-image-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-2 md:hidden">
                    <Button variant="outline" size="sm" type="button" onClick={() => router.back()}>
                    Discard
                    </Button>
                    <Button size="sm" type="submit" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? "Saving..." : "Save Product"}
                    </Button>
                </div>
            </form>
        </Form>
    </main>
  );
}

    