// /app/dashboard/stores/[storeId]/page.tsx
"use client";
import StoreCouponsList from "@/app/features/coupons/components/StoreCouponsList";
import StoreDetailes from "@/app/features/stores/components/detailes/StoreDetailes";
// import StoreDetailes from "@/app/features/stores/components/detailes/temprary";
import { useParams } from "next/navigation";

export default function Page() {
    const { storeId } = useParams();
    if (!storeId) {
        return <div>Store ID not found</div>;
    }

    return (
        <div className="m-2 mr-5 md:space-x-4 space-y-4 md:space-y-0">
            {/* <div className="w-full space-y-6 pb-8"> */}
            <StoreDetailes storeId={storeId as string} />
            <StoreCouponsList storeId={storeId as string} />
        </div>

    )
}
