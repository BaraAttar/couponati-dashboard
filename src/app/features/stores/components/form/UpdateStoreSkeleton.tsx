"use client";

import { Card, CardHeader, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function UpdateStoreSkeleton() {
    return (
        <Card className="w-full max-w-lg min-w-[320px] p-4 space-y-6">
            <CardHeader className="space-y-4">
                {/* Title */}
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-64" />

                {/* Name */}
                <div className="flex gap-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>

                {/* Description */}
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />

                {/* Categories */}
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-10 w-full" />

                {/* Icon */}
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-10 w-full" />

                {/* Banner */}
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-10 w-full" />

                {/* Link */}
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-10 w-full" />

                {/* Active Switch */}
                <div className="flex items-center justify-between border px-4 py-3 rounded-md">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-6 w-10 rounded-full" />
                </div>
            </CardHeader>

            <CardFooter>
                <Skeleton className="h-10 w-full" />
            </CardFooter>
        </Card>
    );
}
