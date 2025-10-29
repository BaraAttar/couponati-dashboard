"use client"
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-sans">
      <main className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold text-foreground">Welcome to Couponati Dashboard</h1>
        <Button onClick={() => router.push('/login')} variant="default">login</Button>
      </main>
    </div>
  );
}
