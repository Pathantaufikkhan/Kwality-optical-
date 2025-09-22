
'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { auth } from "@/lib/firebase";
import { addUser } from "@/app/actions";
import { Logo } from "@/components/layout/logo";

export default function VerifyOtpPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const confirmationResult = window.confirmationResult;
            const result = await confirmationResult.confirm(otp);
            const user = result.user; // User is now signed in with phone number

            // Now, create the user with email/password and link credentials
            const pendingUserData = JSON.parse(localStorage.getItem('pending-user') || '{}');
            const { email, password, firstName, lastName } = pendingUserData;
            
            if (!email || !password) {
                throw new Error("Could not find user details. Please sign up again.");
            }

            // Create user with email and password
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const emailUser = userCredential.user;

            // Save user data to Firestore
            const dbResult = await addUser({
                uid: emailUser.uid,
                email: emailUser.email || '',
                firstName,
                lastName,
            });

            if (dbResult.success) {
                toast({
                    title: "Account Verified & Created",
                    description: "You have been successfully signed up.",
                });
                localStorage.removeItem('pending-user');
                router.push("/dashboard");
            } else {
                 toast({
                    variant: "destructive",
                    title: "Database Error",
                    description: "Your account was verified but we couldn't save your profile. Please contact support.",
                });
            }

        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Verification Failed",
                description: error.message || "The OTP is incorrect or has expired.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] py-12">
            <Card className="mx-auto max-w-sm w-full">
                <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                        <Logo />
                    </div>
                    <CardTitle className="text-2xl">Verify Your Phone</CardTitle>
                    <CardDescription>
                        Enter the 6-digit code sent to your phone.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleVerify} className="grid gap-4">
                        <div className="grid gap-2">
                        <Label htmlFor="otp">Verification Code</Label>
                        <Input
                            id="otp"
                            type="text"
                            placeholder="123456"
                            required
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            maxLength={6}
                        />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? "Verifying..." : "Verify & Create Account"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

