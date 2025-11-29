import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function StoreDetailesSkeleton() {
    return (
        <div className="w-full space-y-6 pb-8">
            {/* Store Header Skeleton */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row gap-6">
                        <Skeleton className="w-32 h-32 rounded-lg" />
                        <div className="flex-1 space-y-3">
                            <Skeleton className="h-8 w-2/3" />
                            <Skeleton className="h-4 w-1/3" />
                            <Skeleton className="h-16 w-full" />
                        </div>
                    </div>
                </CardHeader>
            </Card>

            {/* Coupons Section Skeleton */}
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/3" />
                </CardHeader>
                <CardContent>
                    <CouponTableSkeleton />
                </CardContent>
            </Card>
        </div>
    );
}

function CouponTableSkeleton() {
    return (
        <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
            ))}
        </div>
    );
}