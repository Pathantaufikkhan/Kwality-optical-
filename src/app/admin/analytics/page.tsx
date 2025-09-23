
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { getOrders } from "@/app/actions";
import { useEffect, useState, useMemo } from 'react';
import type { Order, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { formatPrice } from '@/lib/utils';
import { products } from '@/lib/products';
import { Loader } from 'lucide-react';

export default function AnalyticsPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchOrders = async () => {
            const result = await getOrders();
            if (result.success && result.data) {
                setOrders(result.data);
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to fetch order data for analytics."
                });
            }
            setIsLoading(false);
        };
        fetchOrders();
    }, [toast]);

    const monthlyRevenue = useMemo(() => {
        const revenueByMonth: { [key: string]: number } = {};
        orders.forEach(order => {
            if (order.status === 'Fulfilled') {
                const month = new Date(order.createdAt).toLocaleString('default', { month: 'short', year: 'numeric' });
                if (!revenueByMonth[month]) {
                    revenueByMonth[month] = 0;
                }
                revenueByMonth[month] += order.totalAmount;
            }
        });
        
        const sortedMonths = Object.keys(revenueByMonth).sort((a, b) => {
            return new Date(a).getTime() - new Date(b).getTime();
        });

        return sortedMonths.map(month => ({ month, revenue: revenueByMonth[month] }));

    }, [orders]);
    
    const salesByStyle = useMemo(() => {
        const styleCount: { [key: string]: number } = {};
        orders.forEach(order => {
             order.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    if (!styleCount[product.style]) {
                        styleCount[product.style] = 0;
                    }
                    styleCount[product.style] += item.quantity;
                }
             });
        });
        return Object.keys(styleCount).map(style => ({ style, count: styleCount[style] }));

    }, [orders]);


    if (isLoading) {
        return (
             <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
                <Loader className="h-8 w-8 animate-spin" />
                <p className="ml-2">Loading analytics...</p>
            </div>
        )
    }

    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Revenue</CardTitle>
                        <CardDescription>Total revenue from fulfilled orders per month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={{}} className="h-[300px] w-full">
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyRevenue} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis tickFormatter={(value) => formatPrice(value as number)} />
                                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} formatter={(value) => formatPrice(value as number)} />
                                    <Legend />
                                    <Bar dataKey="revenue" fill="hsl(var(--primary))" name="Revenue" />
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Sales by Style</CardTitle>
                        <CardDescription>Total units sold for each product style.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ChartContainer config={{}} className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesByStyle} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis dataKey="style" type="category" />
                                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                    <Legend />
                                    <Bar dataKey="count" fill="hsl(var(--accent))" name="Units Sold" />
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
