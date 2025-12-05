"use client";

import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
import { Copy, Loader, Trash2Icon } from "lucide-react";
import { toast } from "sonner";
import CreateCouponDialog from "./CreateCouponFormDialog";
import { useCouponsByStoreId } from "../hooks/useCouponsByStoreId";
import CouponsSkeleton from "./CouponsSkeleton";
import UpdateCouponDialog from "./UpdateFormDialog";
import { useDeleteCoupon } from "../hooks/useDeleteCoupone";
import { ConfirmDialog } from "@/components/confirm-dialog";

interface StoreCouponsListProps {
    storeId: string;
}

export default function StoreCouponsList({ storeId }: StoreCouponsListProps) {
    const { loadCoupons, coupons, loading } = useCouponsByStoreId();
    const { deleteCouponAction, deletingCouponId } = useDeleteCoupon();

    useEffect(() => {
        loadCoupons(storeId)
    }, [loadCoupons, storeId])

    const handleCopyCouponCode = (code: string) => {
        navigator.clipboard.writeText(code);
        toast.success('Coupon code copied');
    };

    const handleDeleteCoupon = (id: string) => {
        deleteCouponAction(id)
    };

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
                <CreateCouponDialog storeId={storeId} />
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
                                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopyCouponCode(coupon.code)}>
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
                                                <UpdateCouponDialog couponId={coupon._id} />
                                                {/* {deletingCouponId === coupon._id ? 
                                                <Loader className="animate-spin" size={18} strokeWidth={1.5} /> 
                                                : <Trash2Icon size={18} strokeWidth={1.5} />} */}
                                                <ConfirmDialog
                                                    entityType="coupon"
                                                    title="Delete Coupon"
                                                    onConfirm={() => handleDeleteCoupon(coupon._id)}
                                                    loading={deletingCouponId === coupon._id}
                                                />
                                                {/* <Button
                                                    variant="ghost" size="icon" className="text-destructive hover:text-destructive"
                                                    onClick={() => { handleDeleteCoupon(coupon._id) }}>
                                                    {deletingCouponId === coupon._id ? <Loader className="animate-spin" size={18} strokeWidth={1.5} /> : <Trash2Icon size={18} strokeWidth={1.5} />}
                                                </Button> */}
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
