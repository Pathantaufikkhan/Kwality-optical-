
'use server';

import { suggestFrames, type SuggestFramesInput } from "@/ai/flows/personalized-frame-suggestions";
import { tryOnFrames, type TryOnFramesInput } from "@/ai/flows/virtual-try-on-flow";
import { products } from "@/lib/products";
import type { Product } from "@/lib/types";

export async function getFrameSuggestions(input: SuggestFramesInput) {
    try {
        const result = await suggestFrames(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting frame suggestions:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to get suggestions. ${errorMessage}` };
    }
}

export async function getTryOnImage(input: TryOnFramesInput) {
    try {
        const result = await tryOnFrames(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error getting try-on image:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to get try-on image. ${errorMessage}` };
    }
}

export async function addProduct(productData: Omit<Product, 'id' | 'image'>) {
    try {
        // In a real app, this would write to a database.
        // For this demo, we'll just log it.
        console.log("Adding product:", productData);
        const newProduct: Product = {
            id: (products.length + 1).toString(),
            image: `product-${products.length + 1}`, // Simplistic image assignment
            ...productData
        };
        products.push(newProduct); // This mutation is for demo purposes on the server instance
        return { success: true, data: newProduct };
    } catch (error) {
        console.error("Error adding product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to add product. ${errorMessage}` };
    }
}

export async function deleteProduct(productId: string) {
    try {
        // In a real app, this would delete from a database.
        console.log("Deleting product:", productId);
        const index = products.findIndex(p => p.id === productId);
        if (index > -1) {
            products.splice(index, 1); // This mutation is for demo purposes
        } else {
            throw new Error("Product not found");
        }
        return { success: true };
    } catch (error) {
        console.error("Error deleting product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to delete product. ${errorMessage}` };
    }
}
