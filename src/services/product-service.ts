
'use server';

import { collection, getDocs, addDoc, deleteDoc, doc, setDoc, type Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/lib/types';

const productsCollection = collection(db, 'products');

export async function getProducts(): Promise<Product[]> {
    try {
        const snapshot = await getDocs(productsCollection);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    } catch (error) {
        console.error("Error fetching products from Firestore:", error);
        // In case of error, you might want to return an empty array or handle it differently
        return [];
    }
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

export async function deleteProductFromDb(productId: string): Promise<void> {
    const productDoc = doc(db, 'products', productId);
    await deleteDoc(productDoc);
}

// User-related services

export type UserData = {
    uid: string;
    email: string;
    firstName: string;
    lastName: string;
    createdAt?: string; // Changed to string
};

export async function addUserToDb(userData: UserData): Promise<void> {
    const userDocRef = doc(db, 'users', userData.uid);
    await setDoc(userDocRef, {
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        createdAt: new Date(),
    });
}

export async function getUsersFromDb(): Promise<UserData[]> {
    try {
        const usersCollection = collection(db, 'users');
        const snapshot = await getDocs(usersCollection);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;
            return {
                uid: doc.id,
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                createdAt: createdAt ? createdAt.toDate().toISOString() : undefined
            } as UserData;
        });
    } catch (error) {
        console.error("Error fetching users from Firestore:", error);
        return [];
    }
}
