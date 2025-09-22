
'use client';

import {
  Activity,
  CreditCard,
  DollarSign,
  Users,
  Loader,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { getUsers } from "@/app/actions";

const ADMIN_EMAIL = 'admin@example.com';

const recentOrders = [
    {
        name: "Olivia Martin",
        email: "olivia.martin@email.com",
        type: "Sale",
        status: "Approved",
        date: "2023-07-15",
        amount: "$250.00"
    },
    {
        name: "Jackson Lee",
        email: "jackson.lee@email.com",
        type: "Sale",
        status: "Approved",
        date: "2023-07-14",
        amount: "$150.00"
    },
    {
        name: "Isabella Nguyen",
        email: "isabella.nguyen@email.com",
        type: "Refund",
        status: "Declined",
        date: "2023-07-13",
        amount: "$350.00"
    },
    {
        name: "William Kim",
        email: "will@email.com",
        type: "Sale",
        status: "Approved",
        date: "2023-07-12",
        amount: "$450.00"
    },
    {
        name: "Sofia Davis",
        email: "sofia.davis@email.com",
        type: "Sale",
        status: "Approved",
        date: "2023-07-11",
        amount: "$550.00"
    }
];


export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [customerCount, setCustomerCount] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        if (currentUser.email === ADMIN_EMAIL) {
          setUser(currentUser);
          setIsAuthorized(true);
          fetchCustomerCount();
        } else {
          router.push('/'); // Redirect non-admin users
        }
      } else {
        router.push('/login');
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const fetchCustomerCount = async () => {
      const result = await getUsers();
      if (result.success && result.data) {
          setCustomerCount(result.data.length);
      }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!isAuthorized) {
    // This will be shown briefly while redirecting
    return (
      <div className="flex items-center justify-center h-screen">
        <p>You are not authorized to view this page.</p>
      </div>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Orders
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12,234</div>
              <p className="text-xs text-muted-foreground">
                +19% from last month
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{customerCount}</div>
              <p className="text-xs text-muted-foreground">
                Total registered users
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Now</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+573</div>
              <p className="text-xs text-muted-foreground">
                +201 since last hour
              </p>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              A list of your most recent orders.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order, index) => (
                    <TableRow key={index}>
                    <TableCell>
                        <div className="font-medium">{order.name}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                        {order.email}
                        </div>
                    </TableCell>
                    <TableCell>{order.type}</TableCell>
                    <TableCell>
                        <Badge className="text-xs" variant={order.status === 'Approved' ? 'default' : 'destructive'}>
                         {order.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell className="text-right">{order.amount}</TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
  );
}
