"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "../hooks/useRegister";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import AnimationButton from "@/components/ui/button-tap-animation";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export function RegisterForm() {
    const router = useRouter();
    const { register, loading, error } = useRegister();
    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("12345678");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await register({ userName, password });
    };
    return (
        <Card className="max-w-sm">
            <CardHeader>
                <div className="flex">
                    <div>
                        <CardTitle>Create a new account</CardTitle>
                        <CardDescription>
                            Enter your details below to create your account.
                        </CardDescription>
                    </div>
                    <Button variant="link" onClick={() => router.push("/login")} >Log in</Button>
                </div>
            </CardHeader>
            <CardContent>
                <form >
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                id="username"
                                type="text"
                                placeholder="username"
                                value={userName}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Password</Label>

                            </div>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)} required />
                            {error && <p className="text-sm text-red-500">{error}</p>}
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
                {loading ?
                    // Processing
                    <AnimationButton className="w-full" disabled>
                        <Spinner />
                        Processing
                    </AnimationButton> :
                    // Log in
                    <AnimationButton
                        onClick={handleSubmit}
                        type="submit"
                        className="w-full">
                        Register
                    </AnimationButton>
                }
            </CardFooter>
        </Card >
    )

}
