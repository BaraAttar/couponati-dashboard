"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { createCoupon } from "../services/couponsService";
import { CouponsListType, CreateCouponBody } from "../types/coupon.types";
import { useCouponsStore } from "../store/coupons-list.store";
import { usePathname } from "next/navigation";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useCreateCoupon() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const addCoupon = useCouponsStore().addCoupon;
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const handleCreateCoupon = async (body: CreateCouponBody, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");
            console.log("createCoupon:", body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await createCoupon(token, body);

            if (res.success) {
                onSuccess?.();
                toast.success("Coupon created successfully");
                console.log(res.data);

                addCoupon({
                    ...res.data,
                    description: res.data.description?.[locale] || res.data.description,
                } as CouponsListType);
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        handleCreateCoupon,
    };
}
