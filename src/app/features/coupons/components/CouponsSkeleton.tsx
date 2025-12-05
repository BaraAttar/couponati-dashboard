import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function CouponsSkeleton() {
    return (<Card>
        <CardHeader>
            <Skeleton className="h-6 w-1/3" />
        </CardHeader>
        <CardContent>
            <CouponTableSkeleton />
        </CardContent>
    </Card>);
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