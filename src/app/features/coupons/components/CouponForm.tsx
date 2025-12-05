'use client';

import { useEffect, useState } from 'react';
import { CouponDetailsType, CreateCouponBody } from '../types/coupon.types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { postRequest, putRequest } from '@/app/features/shared/services/useCrudService';

interface CouponFormData {
    code: string;
    discount: number;
    usedCount: number;
    descriptionAr: string;
    descriptionEn: string;
    expiryDate: string;
    active: boolean;
}

interface CouponFormProps {
    storeId: string;
    coupon?: CouponDetailsType | null;
    mode: 'create' | 'edit';
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function CouponForm({
    storeId,
    coupon,
    mode,
    onSuccess,
    onCancel,
}: CouponFormProps) {
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('token') || '';
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<CouponFormData>({
        code: coupon?.code || '',
        discount: coupon?.discount || 0,
        usedCount: coupon?.usedCount || 0,
        descriptionAr: coupon?.description?.ar || '',
        descriptionEn: coupon?.description?.en || '',
        expiryDate: coupon?.expiryDate
            ? new Date(coupon.expiryDate).toISOString().split('T')[0]
            : '',
        active: coupon?.active ?? true,
    });

    useEffect(() => {
        if (coupon) {
            setFormData({
                code: coupon.code,
                discount: coupon.discount,
                usedCount: coupon.usedCount || 0,
                descriptionAr: coupon.description?.ar || '',
                descriptionEn: coupon.description?.en || '',
                expiryDate: coupon.expiryDate
                    ? new Date(coupon.expiryDate).toISOString().split('T')[0]
                    : '',
                active: coupon.active,
            });
        }
    }, [coupon]);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.code.trim()) {
            newErrors.code = 'Coupon code is required';
        }

        if (formData.discount < 0 || formData.discount > 100) {
            newErrors.discount = 'Discount must be between 0 and 100';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                type === 'number' || (name === 'discount' && !Number.isNaN(parseFloat(value)))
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

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        if (!token) {
            toast.error('Please log in first');
            return;
        }

        try {
            setLoading(true);

            if (mode === 'create') {
                const createBody: CreateCouponBody = {
                    code: formData.code,
                    discount: formData.discount,
                    usedCount: formData.usedCount,
                    description: {
                        ar: formData.descriptionAr,
                        en: formData.descriptionEn,
                    },
                    expiryDate: formData.expiryDate
                        ? new Date(formData.expiryDate)
                        : undefined,
                    active: formData.active,
                    store: storeId,
                };

                const response = await postRequest<CreateCouponBody, { success: boolean; data: CouponDetailsType }>(
                    'coupon',
                    token,
                    createBody
                );

                if (response?.success) {
                    onSuccess?.();
                } else {
                    toast.error('Failed to create coupon');
                }
            } else if (mode === 'edit' && coupon) {
                const updateBody = {
                    id: coupon._id,
                    code: formData.code,
                    discount: formData.discount,
                    usedCount: formData.usedCount,
                    description: {
                        ar: formData.descriptionAr,
                        en: formData.descriptionEn,
                    },
                    expiryDate: formData.expiryDate
                        ? new Date(formData.expiryDate)
                        : undefined,
                    active: formData.active,
                };

                const response = await putRequest<{ id: string; code?: string; discount?: number; usedCount?: number; description?: { ar: string; en: string }; expiryDate?: Date; active?: boolean }, { success: boolean; data: CouponDetailsType }>(
                    'coupon',
                    token,
                    updateBody
                );

                if (response?.success) {
                    onSuccess?.();
                } else {
                    toast.error('Failed to update coupon');
                }
            }
        } catch (error: unknown) {
            const errorMessage =
                error instanceof Error ? error.message : 'An unexpected error occurred';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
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
                    value={formData.code}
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
                    value={formData.discount}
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
                    name="descriptionAr"
                    placeholder="Add a description for the coupon..."
                    value={formData.descriptionAr}
                    onChange={handleInputChange}
                    disabled={loading}
                    rows={3}
                />
            </div>

            {/* Description EN */}
            <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description (English)</Label>
                <Textarea
                    id="descriptionEn"
                    name="descriptionEn"
                    placeholder="Add description..."
                    value={formData.descriptionEn}
                    onChange={handleInputChange}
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
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    disabled={loading}
                />
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/50">
                <Switch
                    id="active"
                    checked={formData.active}
                    onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                            ...prev,
                            active: checked,
                        }))
                    }
                    disabled={loading}
                />
                <Label htmlFor="active" className="cursor-pointer flex-1">
                    {formData.active ? 'Coupon is Active' : 'Coupon is Inactive'}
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
                    {mode === 'create' ? 'Create Coupon' : 'Update Coupon'}
                </Button>
            </div>
        </form>
    );
}
