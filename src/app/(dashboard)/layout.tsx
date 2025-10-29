"use client"
import SimpleSidebar from "@/components/app-sidebar"
import { Button } from "@/components/ui/Button"
import { useState } from "react";
import { PanelLeft } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(true);

    return (
        <div className="flex">
            <SimpleSidebar open={open} />
            <main className="flex-1 pt-2 bg-gray-100 min-h-screen">
                <Button onClick={() => setOpen(!open)} variant="ghost" > <PanelLeft /> </Button>
                {children}
            </main>
        </div>
    )
}
