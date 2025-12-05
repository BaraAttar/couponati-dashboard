"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function UpdateCouponSkeleton() {
    return (
        <div className="space-y-4 p-5">
            {/* Coupon Code */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-24" /> {/* Label */}
                <Skeleton className="h-10 w-full" /> {/* Input */}
            </div>

            {/* Discount */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-32" /> {/* Label */}
                <Skeleton className="h-10 w-full" /> {/* Input */}
            </div>

            {/* Description AR */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-28" /> {/* Label */}
                <Skeleton className="h-20 w-full" /> {/* Textarea */}
            </div>

            {/* Description EN */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-28" /> {/* Label */}
                <Skeleton className="h-20 w-full" /> {/* Textarea */}
            </div>

            {/* Expiry Date */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-24" /> {/* Label */}
                <Skeleton className="h-10 w-full" /> {/* Date Input */}
            </div>

            {/* Active Status Switch */}
            <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Skeleton className="h-6 w-11 rounded-full" /> {/* Switch */}
                <Skeleton className="h-4 w-32" /> {/* Label Text */}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t mt-4">
                <Skeleton className="h-10 w-20" /> {/* Cancel Button */}
                <Skeleton className="h-10 w-32" /> {/* Save Button */}
            </div>
        </div>
    );
}