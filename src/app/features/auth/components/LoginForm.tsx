"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "../hooks/useLogin";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import AnimationButton from "@/components/ui/button-tap-animation";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export function LoginForm() {
    const router = useRouter();
    const { login, loading, error } = useLogin();
    const [userName, setUsername] = useState("baraTest");
    const [password, setPassword] = useState("baraTest");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await login({ userName, password });
    };
    return (
        <Card className="max-w-sm">
            <CardHeader >
                <div className="flex">
                    <div>
                        <CardTitle>Login to your account</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account
                        </CardDescription>
                    </div>
                    <Button variant="link" onClick={() => router.push("/register")} >Register</Button>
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
                                <a
                                    href="#"
                                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                >
                                    Forgot your password?
                                </a>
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
                        Log in
                    </AnimationButton>
                }
            </CardFooter>
        </Card >
    )

}
