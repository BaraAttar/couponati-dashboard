'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { useStoreById } from '../../hooks/useStoreById';
import { CouponsListType } from '@/app/features/coupons/types/coupon.types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import AnimationButton from '@/components/ui/button-tap-animation';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import CouponForm from '@/app/features/coupons/components/CouponForm';
import { Plus, Edit2, Trash2, Copy } from 'lucide-react';
import { getByIdRequest } from '@/app/features/shared/services/useCrudService';
import { CouponDetailsType } from '@/app/features/coupons/types/coupon.types';
import { toast } from 'sonner';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar';

interface StoreDetailesProps {
    storeId: string;
}

type DialogMode = 'create' | 'edit';

export default function StoreDetailes({ storeId }: StoreDetailesProps) {
    const { store, loading, error } = useStoreById(storeId);
    const [coupons, setCoupons] = useState<CouponsListType[]>([]);
    const [couponsLoading, setCouponsLoading] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [dialogMode, setDialogMode] = useState<DialogMode>('create');
    const [selectedCoupon, setSelectedCoupon] = useState<CouponDetailsType | null>(null);

    // جلب قائمة الكوبونات الخاصة بالمتجر
    const fetchStoreCoupons = useCallback(async () => {
        if (!store?._id) return;
        try {
            setCouponsLoading(true);
            const response = await getByIdRequest<{ success: boolean; data: CouponsListType[] }>(
                `store/${store._id}/coupons`,
                ''
            );
            if (response?.data) {
                setCoupons(response.data || []);
            }
        } catch {
            toast.error('فشل تحميل الكوبونات');
        } finally {
            setCouponsLoading(false);
        }
    }, [store?._id]);

    // تحميل الكوبونات عند تحميل بيانات المتجر
    useEffect(() => {
        fetchStoreCoupons();
    }, [fetchStoreCoupons]);

    const handleOpenCreateDialog = () => {
        setSelectedCoupon(null);
        setDialogMode('create');
        setDialogOpen(true);
    };

    const handleOpenEditDialog = async (couponId: string) => {
        try {
            const response = await getByIdRequest<{ success: boolean; data: CouponDetailsType }>(
                `coupon/${couponId}`,
                ''
            );
            if (response?.data) {
                setSelectedCoupon(response.data);
                setDialogMode('edit');
                setDialogOpen(true);
            }
        } catch {
            toast.error('فشل تحميل تفاصيل الكوبون');
        }
    };

    const handleCouponSuccess = async () => {
        setDialogOpen(false);
        await fetchStoreCoupons();
        toast.success(
            dialogMode === 'create'
                ? 'تم إنشاء الكوبون بنجاح'
                : 'تم تحديث الكوبون بنجاح'
        );
    };

    const handleCopyCouponCode = (code: string) => {
        navigator.clipboard.writeText(code);
        toast.success('تم نسخ كود الكوبون');
    };

    const handleDeleteCoupon = async () => {
        if (!window.confirm('هل أنت متأكد من حذف الكوبون؟')) return;
        toast.info('ميزة الحذف قيد التطوير');
    };

    if (loading) {
        return <StoreDetailesSkeleton />;
    }

    if (error || !store) {
        return (
            <div className="w-full h-screen flex items-center justify-center">
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">خطأ</CardTitle>
                        <CardDescription>
                            {error || 'لم يتم العثور على المتجر'}
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    return (
        <div className="w-full space-y-6 pb-8">
            {/* Store Header */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Store Icon/Banner */}
                        <div className="shrink-0">
                            {store.banner ? (
                                <div className="relative w-32 h-32 rounded-lg overflow-hidden border">
                                    <Avatar>
                                        <AvatarImage src={store.banner ?? ""} alt={store.banner ?? ""} />
                                    </Avatar>


                                    {/* <Image
                                        src={store.banner}
                                        alt={store.name.ar || store.name.en}
                                        fill
                                        className="object-cover"
                                    /> */}
                                </div>
                            ) : store.icon ? (
                                <div className="relative w-32 h-32 rounded-lg overflow-hidden border bg-muted">
                                    <Avatar>

                                        <AvatarImage src={store.banner ?? ""} alt={store.banner ?? ""} />
                                    </Avatar>
                                    {/* <Image
                                        src={store.icon}
                                        alt={store.name.ar || store.name.en}
                                        fill
                                        className="object-contain p-2"
                                    /> */}
                                </div>
                            ) : (
                                <div className="w-32 h-32 rounded-lg border-2 border-dashed bg-muted flex items-center justify-center">
                                    <span className="text-xs text-muted-foreground">لا توجد صورة</span>
                                </div>
                            )}
                        </div>

                        {/* Store Info */}
                        <div className="flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="flex-1">
                                    <CardTitle className="text-2xl mb-2">
                                        {store.name.ar}
                                        {store.name.en && (
                                            <span className="text-lg text-muted-foreground ms-2">
                                                {store.name.en}
                                            </span>
                                        )}
                                    </CardTitle>
                                    <div className="flex flex-wrap gap-2 items-center mb-4">
                                        <Badge
                                            variant={store.active ? 'default' : 'secondary'}
                                        >
                                            {store.active ? 'مفعل' : 'معطل'}
                                        </Badge>
                                        {store.category && store.category.length > 0 && (
                                            <div className="flex flex-wrap gap-1">
                                                {store.category.map((cat) => (
                                                    <Badge
                                                        key={cat._id}
                                                        variant="outline"
                                                    >
                                                        {cat.name.ar}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Store Description */}
                            {store.description && (
                                <div className="mt-4">
                                    <p className="text-sm font-semibold text-muted-foreground mb-1">
                                        الوصف
                                    </p>
                                    <p className="text-base">
                                        {store.description.ar}
                                        {store.description.en && (
                                            <span className="text-muted-foreground ms-2 text-sm">
                                                {store.description.en}
                                            </span>
                                        )}
                                    </p>
                                </div>
                            )}

                            {/* Store Link */}
                            {store.link && (
                                <div className="mt-3">
                                    <p className="text-sm font-semibold text-muted-foreground mb-1">
                                        رابط المتجر
                                    </p>
                                    <a
                                        href={store.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline text-sm break-all"
                                    >
                                        {store.link}
                                    </a>
                                </div>
                            )}

                            {/* Store Metadata */}
                            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
                                <div>
                                    <p className="text-xs text-muted-foreground">ترتيب المتجر</p>
                                    <p className="text-sm font-semibold">{store.order}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">عدد الكوبونات</p>
                                    <p className="text-sm font-semibold">{coupons.length}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">تاريخ الإنشاء</p>
                                    <p className="text-sm font-semibold">
                                        {new Date(store.createdAt).toLocaleDateString('ar-SA')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            {/* Coupons Section */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>الكوبونات</CardTitle>
                        <CardDescription>
                            إدارة الكوبونات الخاصة بهذا المتجر
                        </CardDescription>
                    </div>
                    <AnimationButton
                        onClick={handleOpenCreateDialog}
                        size="sm"
                        className="gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        <span>كوبون جديد</span>
                    </AnimationButton>
                </CardHeader>

                <CardContent>
                    {couponsLoading ? (
                        <CouponTableSkeleton />
                    ) : coupons.length === 0 ? (
                        <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-6 text-balance rounded-lg border-dashed p-6 text-center md:p-12">
                            <div className="flex max-w-sm flex-col items-center gap-2 text-center">
                                <div className="text-lg font-medium tracking-tight">لا توجد كوبونات</div>
                                <div className="text-muted-foreground text-sm/relaxed">لم يتم إنشاء أي كوبونات لهذا المتجر حتى الآن</div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="text-right">الكود</TableHead>
                                        <TableHead className="text-center">الخصم</TableHead>
                                        <TableHead className="text-center">مرات الاستخدام</TableHead>
                                        <TableHead className="text-center">الحالة</TableHead>
                                        <TableHead className="text-center">تاريخ الانتهاء</TableHead>
                                        <TableHead className="text-center">الإجراءات</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {coupons.map((coupon) => (
                                        <TableRow key={coupon._id}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <code className="px-2 py-1 bg-muted rounded text-sm font-mono">
                                                        {coupon.code}
                                                    </code>
                                                    <button
                                                        onClick={() =>
                                                            handleCopyCouponCode(coupon.code)
                                                        }
                                                        className="p-1 hover:bg-muted rounded transition"
                                                        title="نسخ الكود"
                                                    >
                                                        <Copy className="w-4 h-4 text-muted-foreground" />
                                                    </button>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <span className="font-semibold text-primary">
                                                    {coupon.discount}%
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                {coupon.usedCount || 0}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <Badge
                                                    variant={
                                                        coupon.active ? 'default' : 'secondary'
                                                    }
                                                >
                                                    {coupon.active ? 'مفعل' : 'معطل'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                {coupon.expiryDate ? (
                                                    <span>
                                                        {new Date(
                                                            coupon.expiryDate
                                                        ).toLocaleDateString('ar-SA')}
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground text-sm">
                                                        بدون تاريخ
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex items-center justify-center gap-1">
                                                    <button
                                                        onClick={() =>
                                                            handleOpenEditDialog(
                                                                coupon._id
                                                            )
                                                        }
                                                        className="p-1.5 hover:bg-muted rounded transition"
                                                        title="تحرير"
                                                    >
                                                        <Edit2 className="w-4 h-4 text-blue-600" />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDeleteCoupon()
                                                        }
                                                        className="p-1.5 hover:bg-muted rounded transition"
                                                        title="حذف"
                                                    >
                                                        <Trash2 className="w-4 h-4 text-destructive" />
                                                    </button>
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

            {/* Coupon Form Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            {dialogMode === 'create'
                                ? 'إضافة كوبون جديد'
                                : 'تحرير الكوبون'}
                        </DialogTitle>
                        <DialogDescription>
                            {dialogMode === 'create'
                                ? 'أنشئ كوبون جديد لهذا المتجر'
                                : 'عدّل بيانات الكوبون'}
                        </DialogDescription>
                    </DialogHeader>
                    {storeId && (
                        <CouponForm
                            storeId={storeId}
                            coupon={selectedCoupon}
                            mode={dialogMode}
                            onSuccess={handleCouponSuccess}
                            onCancel={() => setDialogOpen(false)}
                        />
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}

// Loading Skeleton
function StoreDetailesSkeleton() {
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

// Coupon Table Skeleton
function CouponTableSkeleton() {
    return (
        <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
            ))}
        </div>
    );
}
