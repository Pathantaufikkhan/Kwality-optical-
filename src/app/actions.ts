
'use server';

import { suggestFrames, type SuggestFramesInput } from "@/ai/flows/personalized-frame-suggestions";
import { tryOnFrames, type TryOnFramesInput } from "@/ai/flows/virtual-try-on-flow";
import { 
    getProducts as getProductsFromDb,
    getProductById as getProductByIdFromDb, 
    addProduct as addProductToDb, 
    updateProduct as updateProductInDb,
    deleteProductFromDb,
    addUserToDb as addUserToDatabase,
    getUsersFromDb,
    type UserData
} from "@/services/product-service";
import { addOrderToDb, getOrdersFromDb, getOrdersByUserIdFromDb } from "@/services/order-service";
import type { Product, Order } from "@/lib/types";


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

export async function getProducts() {
    try {
        const products = await getProductsFromDb();
        return { success: true, data: products };
    } catch (error) {
        console.error("Error fetching products:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to fetch products. ${errorMessage}` };
    }
}

export async function getProductById(productId: string) {
    try {
        const product = await getProductByIdFromDb(productId);
        if (product) {
            return { success: true, data: product };
        } else {
            return { success: false, error: "Product not found." };
        }
    } catch (error) {
        console.error("Error fetching product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to fetch product. ${errorMessage}` };
    }
}

export async function addProduct(productData: Omit<Product, 'id' | 'image'>) {
    try {
        const newProduct = await addProductToDb(productData);
        return { success: true, data: newProduct };
    } catch (error) {
        console.error("Error adding product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to add product. ${errorMessage}` };
    }
}

export async function updateProduct(productId: string, productData: Partial<Omit<Product, 'id' | 'image'>>) {
    try {
        await updateProductInDb(productId, productData);
        return { success: true };
    } catch (error) {
        console.error("Error updating product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to update product. ${errorMessage}` };
    }
}

export async function deleteProduct(productId: string) {
    try {
        await deleteProductFromDb(productId);
        return { success: true };
    } catch (error) {
        console.error("Error deleting product:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to delete product. ${errorMessage}` };
    }
}

export async function addUser(userData: UserData) {
    try {
        await addUserToDatabase(userData);
        return { success: true };
    } catch (error) {
        console.error("Error saving user data:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to save user data. ${errorMessage}` };
    }
}

export async function getUsers() {
    try {
        const users = await getUsersFromDb();
        return { success: true, data: users };
    } catch (error) {
        console.error("Error fetching users:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to fetch users. ${errorMessage}` };
    }
}

export async function addOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) {
    try {
        const newOrder = await addOrderToDb(orderData);
        return { success: true, data: newOrder };
    } catch (error) {
        console.error("Error adding order:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to add order. ${errorMessage}` };
    }
}

export async function getOrders() {
    try {
        const orders = await getOrdersFromDb();
        return { success: true, data: orders };
    } catch (error) {
        console.error("Error fetching orders:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to fetch orders. ${errorMessage}` };
    }
}

export async function getOrdersByUserId(userId: string) {
    try {
        const orders = await getOrdersByUserIdFromDb(userId);
        return { success: true, data: orders };
    } catch (error) {
        console.error("Error fetching orders for user:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, error: `Failed to fetch orders. ${errorMessage}` };
    }
}
