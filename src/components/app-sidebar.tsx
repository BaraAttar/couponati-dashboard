"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import AnimationButton from "./ui/button-tap-animation"
import { useLogout } from "@/app/features/auth/hooks/useLogout"
import { LogOut } from "lucide-react"
import { usePathname } from "next/navigation"

const links = [
    { label: "Overview", href: "/dashboard/overview" },
    { label: "Banners", href: "/dashboard/banners" },
    { label: "Categories", href: "/dashboard/categories" },
    { label: "Stores", href: "/dashboard/stores" },
]

export default function SimpleSidebar({ open = true }) {
    const pathname = usePathname();
    const { signout } = useLogout();

    return (
        <aside
            className={cn(
                "md:m-5 md:rounded-xl",
                "h-screen-5 transition-all duration-300 flex flex-col border-r",
                "bg-sidebar text-sidebar-foreground border-sidebar-border",
                open ? "w-64" : "w-0 md:w-16"
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4  ">
                {open && <h2 className="font-bold text-lg">Couponati</h2>}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-2 space-y-2 py-4">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                            "block rounded-md px-4 py-2 font-medium text-sm transition",
                            "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            pathname.includes(link.href) ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
                        )}
                    >
                        {open ? link.label : link.label[0]}
                    </Link>
                ))}
            </nav>

            {/* Footer */}
            <div>
                <AnimationButton
                    variant="default"
                    className="w-full p-2"
                    onClick={() => { signout() }}
                >
                    {open ? "Logout" : null}
                    <LogOut className="h-4.5 w-4.5" />
                </AnimationButton>
            </div>
        </aside>
    )
}
