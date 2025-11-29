"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/Button";
import { Plus, Copy, Edit2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getByIdRequest } from "@/app/features/shared/services/useCrudService";
import { CouponsListResponse, CouponsListType } from "../types/coupon.types";
import AnimationButton from "@/components/ui/button-tap-animation";

// يمكنك استقبال storeId كـ prop لجعله قابلاً لإعادة الاستخدام
interface StoreCouponsListProps {
    storeId: string;
    // onAddClick: () => void;
    // onEditClick: (couponId: string) => void;
}

export default function StoreCouponsList({ storeId }: StoreCouponsListProps) {
    const [coupons, setCoupons] = useState<CouponsListType[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchStoreCoupons = useCallback(async () => {
        if (!storeId) return;
        try {
            setLoading(true);
            const response = await getByIdRequest<CouponsListResponse>("coupon", storeId);
            if (response.success) {
                console.log("coupons:", response);
                // setCoupons(response.data);
            }
        } catch (err) {
            toast.error('Failed to load coupons');
            console.log("coupons:", err);
        } finally {
            setLoading(false);
        }
    }, [storeId]);

    useEffect(() => {
        fetchStoreCoupons();
    }, [fetchStoreCoupons]);

    // وظيفة النسخ
    // const handleCopyCouponCode = (code: string) => {
    //     navigator.clipboard.writeText(code);
    //     toast.success('Coupon code copied');
    // };

    if (loading) {
        return <CouponsSkeleton />;
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Coupons</CardTitle>
                    <CardDescription>Manage coupons for this store</CardDescription>
                </div>
                <AnimationButton onClick={() => { }} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    <span>New Coupon</span>
                </AnimationButton>
            </CardHeader>
            <CardContent>
                {coupons.length === 0 ? (
                    <div className="text-center p-6 border-2 border-dashed rounded-lg">
                        <p className="text-muted-foreground">No coupons found for this store</p>
                    </div>
                ) : (
                    <div className="rounded-lg border overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Code</TableHead>
                                    <TableHead className="text-center">Discount</TableHead>
                                    <TableHead className="text-center">Status</TableHead>
                                    <TableHead className="text-center">Expiry</TableHead>
                                    <TableHead className="text-center">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {coupons.map((coupon) => (
                                    <TableRow key={coupon._id}>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <code className="bg-muted px-2 py-1 rounded text-sm font-mono">{coupon.code}</code>
                                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { }}>
                                                    <Copy className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center font-bold text-primary">{coupon.discount}%</TableCell>
                                        <TableCell className="text-center">
                                            <Badge variant={coupon.active ? 'default' : 'secondary'}>
                                                {coupon.active ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            {coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString() : '-'}
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className="flex items-center justify-center gap-1">
                                                <Button variant="ghost" size="icon" onClick={() => { }}>
                                                    <Edit2 className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function CouponsSkeleton() {
    return <Skeleton className="h-[300px] w-full" />;
}