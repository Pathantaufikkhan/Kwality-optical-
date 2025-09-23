
'use server';

import { collection, getDocs, addDoc, serverTimestamp, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Order, CartItem } from '@/lib/types';
import type { Timestamp } from 'firebase/firestore';

const ordersCollection = collection(db, 'orders');

export async function addOrderToDb(orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> {
    const docRef = await addDoc(ordersCollection, {
        ...orderData,
        status: 'Unfulfilled',
        createdAt: serverTimestamp(),
    });

    return {
        ...orderData,
        id: docRef.id,
        status: 'Unfulfilled',
        createdAt: new Date().toISOString(),
    };
}


export async function getOrdersFromDb(): Promise<Order[]> {
    try {
        const q = query(ordersCollection, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;
            return {
                id: doc.id,
                ...data,
                createdAt: createdAt ? createdAt.toDate().toISOString() : new Date().toISOString(),
            } as Order;
        });
    } catch (error) {
        console.error("Error fetching orders from Firestore:", error);
        return [];
    }
}

export async function getOrdersByUserIdFromDb(userId: string): Promise<Order[]> {
    try {
        const q = query(ordersCollection, where("userId", "==", userId), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;
            return {
                id: doc.id,
                ...data,
                createdAt: createdAt ? createdAt.toDate().toISOString() : new Date().toISOString(),
            } as Order;
        });
    } catch (error) {
        console.error(`Error fetching orders for user ${userId} from Firestore:`, error);
        return [];
    }
}


export async function getRecentOrdersFromDb(count: number): Promise<Order[]> {
    try {
        const q = query(ordersCollection, orderBy('createdAt', 'desc'), limit(count));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;
            return {
                id: doc.id,
                ...data,
                createdAt: createdAt ? createdAt.toDate().toISOString() : new Date().toISOString(),
            } as Order;
        });
    } catch (error) {
        console.error("Error fetching recent orders from Firestore:", error);
        return [];
    }
}
