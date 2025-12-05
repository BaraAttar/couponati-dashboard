"use client";

import { Card, CardHeader, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function UpdateCategorySkeleton() {
    return (
        <Card className="w-full max-w-sm border-none shadow-none">
            <CardHeader className="space-y-6">
                {/* Title & Description */}
                <div className="space-y-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48" />
                </div>

                {/* Name Fields (En & Ar) */}
                <div className="flex w-full">
                    <Skeleton className="h-10 w-1/2 rounded-r-none" />
                    <Skeleton className="h-10 w-1/2 rounded-l-none border-l-0" />
                </div>

                {/* Order Field */}
                <div className="space-y-2">
                    <Skeleton className="h-5 w-16" /> {/* Label */}
                    <Skeleton className="h-10 w-full" /> {/* Input */}
                </div>

                {/* Icon Field */}
                <div className="space-y-2">
                    <Skeleton className="h-5 w-20" /> {/* Label */}
                    <Skeleton className="h-10 w-full" /> {/* Input */}
                </div>

                {/* Active Switch */}
                <div className="flex items-center justify-between rounded-md border px-4 py-2">
                    <div className="flex items-center gap-2">
                        <Skeleton className="size-4 rounded-sm" /> {/* Icon */}
                        <Skeleton className="h-4 w-24" /> {/* Label */}
                    </div>
                    <Skeleton className="h-5 w-9 rounded-full" /> {/* Switch */}
                </div>
            </CardHeader>

            {/* Save Button */}
            <CardFooter>
                <Skeleton className="h-10 w-full" />
            </CardFooter>
        </Card>
    );
}