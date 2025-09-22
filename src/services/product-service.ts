
'use server';

import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/lib/types';

const productsCollection = collection(db, 'products');

export async function getProducts(): Promise<Product[]> {
    const snapshot = await getDocs(productsCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
}

export async function addProduct(productData: Omit<Product, 'id' | 'image'>): Promise<Product> {
    const docRef = await addDoc(productsCollection, {
        ...productData,
        image: `product-${Math.floor(Math.random() * 9) + 1}` // Assign a random placeholder image
    });
    return {
        id: docRef.id,
        image: `product-${Math.floor(Math.random() * 9) + 1}`,
        ...productData,
    };
}

export async function deleteProduct(productId: string): Promise<void> {
    const productDoc = doc(db, 'products', productId);
    await deleteDoc(productDoc);
}
