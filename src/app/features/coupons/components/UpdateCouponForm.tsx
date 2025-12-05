'use client';

import { useEffect, useState } from 'react';
import { CouponDetailsType, UpdateCouponBody } from '../types/coupon.types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useCouponDetailsController } from '../hooks/useCouponById';
import { useUpdateCoupon } from '../hooks/useUpdateCoupon';
import LoadingCard from '@/components/LoadingCard';
import UpdateCouponSkeleton from './UpdateCouponSkeleton';
import { Spinner } from '@/components/ui/spinner';

interface UpdateCouponFormProps {
    couponId: string;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function UpdateCouponForm({
    couponId,
    onSuccess,
    onCancel,
}: UpdateCouponFormProps) {
    const { coupon, loading, loadCoupon } = useCouponDetailsController();

    useEffect(() => {
        loadCoupon(couponId);
    }, [couponId, loadCoupon]);

    if (loading || !coupon) return <UpdateCouponSkeleton />;

    return (
        <AfterCouponLoaded
            coupon={coupon}
            onSuccess={onSuccess}
            onCancel={onCancel}
        />
    );
}

// =========================
// After coupon data loaded
// =========================

function AfterCouponLoaded({
    coupon,
    onSuccess,
    onCancel,
}: {
    coupon: CouponDetailsType;
    onSuccess?: () => void;
    onCancel?: () => void;
}) {
    const { updateCouponAction, loading } = useUpdateCoupon();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<UpdateCouponBody & { id: string }>({
        id: coupon._id,
        code: coupon.code,
        discount: coupon.discount,
        usedCount: coupon.usedCount || 0,
        description: {
            ar: coupon.description?.ar || '',
            en: coupon.description?.en || '',
        },
        expiryDate: coupon.expiryDate
            ? new Date(coupon.expiryDate)
            : undefined,
        active: coupon.active,
    });

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.code?.trim()) {
            newErrors.code = 'Coupon code is required';
        }

        if (
            formData.discount !== undefined &&
            (formData.discount < 0 || formData.discount > 100)
        ) {
            newErrors.discount = 'Discount must be between 0 and 100';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                type === 'number' ||
                    (name === 'discount' && !Number.isNaN(parseFloat(value)))
                    ? parseFloat(value)
                    : value,
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleDescriptionChange = (lang: 'ar' | 'en', value: string) => {
        setFormData((prev) => ({
            ...prev,
            description: {
                ...prev.description,
                [lang]: value,
            },
        }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const submitData: UpdateCouponBody & { id: string } = {
            id: formData.id,
            code: formData.code,
            discount: formData.discount,
            usedCount: formData.usedCount,
            description: {
                ar: formData.description?.ar,
                en: formData.description?.en,
            },
            expiryDate:
                formData.expiryDate && typeof formData.expiryDate === 'string'
                    ? new Date(formData.expiryDate)
                    : formData.expiryDate,
            active: formData.active,
        };

        try {
            await updateCouponAction(submitData);
            onSuccess?.();
        } catch (error) {
            console.error('Error updating coupon:', error);
        }
    };

    return (
        <form onSubmit={onSubmit} className="space-y-4 p-5">
            {/* Coupon Code */}
            <div className="space-y-2">
                <Label htmlFor="code">Coupon Code *</Label>
                <Input
                    id="code"
                    name="code"
                    placeholder="e.g., SAVE20"
                    value={formData.code || ''}
                    onChange={handleInputChange}
                    disabled={loading}
                    className="font-mono"
                />
                {errors.code && (
                    <p className="text-sm text-destructive">{errors.code}</p>
                )}
            </div>

            {/* Discount */}
            <div className="space-y-2">
                <Label htmlFor="discount">Discount Percentage (%) *</Label>
                <Input
                    id="discount"
                    name="discount"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="20"
                    value={formData.discount !== undefined ? formData.discount : ''}
                    onChange={handleInputChange}
                    disabled={loading}
                />
                {errors.discount && (
                    <p className="text-sm text-destructive">
                        {errors.discount}
                    </p>
                )}
            </div>

            {/* Description AR */}
            <div className="space-y-2">
                <Label htmlFor="descriptionAr">Description (Arabic)</Label>
                <Textarea
                    id="descriptionAr"
                    placeholder="Add a description for the coupon..."
                    value={formData.description?.ar || ''}
                    onChange={(e) => handleDescriptionChange('ar', e.target.value)}
                    disabled={loading}
                    rows={3}
                />
            </div>

            {/* Description EN */}
            <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description (English)</Label>
                <Textarea
                    id="descriptionEn"
                    placeholder="Add description..."
                    value={formData.description?.en || ''}
                    onChange={(e) => handleDescriptionChange('en', e.target.value)}
                    disabled={loading}
                    rows={3}
                />
            </div>

            {/* Expiry Date */}
            <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                    id="expiryDate"
                    name="expiryDate"
                    type="date"
                    value={
                        typeof formData.expiryDate === 'string'
                            ? formData.expiryDate
                            : formData.expiryDate instanceof Date
                                ? formData.expiryDate.toISOString().split('T')[0]
                                : ''
                    }
                    onChange={(e) =>
                        setFormData((prev) => ({
                            ...prev,
                            expiryDate: e.target.value,
                        }))
                    }
                    disabled={loading}
                />
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/50">
                <Switch
                    id="active"
                    checked={formData.active ?? true}
                    onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                            ...prev,
                            active: checked,
                        }))
                    }
                    disabled={loading}
                />
                <Label htmlFor="active" className="cursor-pointer flex-1">
                    {formData.active
                        ? 'Coupon is Active'
                        : 'Coupon is Inactive'}
                </Label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                    {loading && <span className="animate-spin me-2">⏳</span>}
                    Update Coupon
                </Button>
            </div>
        </form>
    );
}
