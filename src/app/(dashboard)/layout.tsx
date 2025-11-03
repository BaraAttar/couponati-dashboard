"use client"
import SimpleSidebar from "@/components/app-sidebar"
import { Button } from "@/components/ui/Button"
import { useState } from "react";
import { PanelLeft } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(true);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <div className="flex h-screen">
                <SimpleSidebar open={open} />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-gray-100">
                <div className="p-2">
                    <Button onClick={() => setOpen(!open)} variant="ghost">
                        <PanelLeft />
                    </Button>
                </div>

                {children}
            </main>
        </div>
    )
}
