"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { updateCoupon } from "../services/couponsService";
import { UpdateCouponBody } from "../types/coupon.types";
import { useCouponsStore } from "../store/coupons-list.store";
import { usePathname } from "next/navigation";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useUpdateCoupon() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const updateCouponInList = useCouponsStore().updateCoupon;
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const updateCouponAction = async (body: UpdateCouponBody & { id: string }, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");
            console.log(body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateCoupon(body, token);

            if (res.success) {
                onSuccess?.();
                toast.success("Coupon updated successfully");
                console.log(res.data);
                // Update the coupon in the store
                let expiryDate: Date | undefined = undefined;
                if (body.expiryDate) {
                    expiryDate = typeof body.expiryDate === 'string'
                        ? new Date(body.expiryDate)
                        : body.expiryDate;
                }
                updateCouponInList(body.id, {
                    code: body.code,
                    discount: body.discount,
                    description: body.description?.[locale],
                    active: body.active,
                    expiryDate,
                    usedCount: body.usedCount,
                });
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
        updateCouponAction,
    };
}
