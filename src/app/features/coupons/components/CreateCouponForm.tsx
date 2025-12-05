'use client';

import { useState } from 'react';
import { CreateCouponBody } from '../types/coupon.types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useCreateCoupon } from '../hooks/useCreateCoupon';

interface CreateCouponFormProps {
    storeId: string;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function CreateCouponForm({
    storeId,
    onSuccess,
    onCancel,
}: CreateCouponFormProps) {
    const { handleCreateCoupon, loading } = useCreateCoupon();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<CreateCouponBody>({
        code: '',
        discount: 0,
        description: {
            ar: '',
            en: '',
        },
        expiryDate: undefined,
        active: true,
        store: storeId,
    });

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

    // const handleDescriptionChange = (lang: 'ar' | 'en', value: string) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         description: {
    //             ...prev.description,
    //             [lang]: value,
    //         },
    //     }));
    // };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }
        handleCreateCoupon(formData, onSuccess)

        // const submitData: CreateCouponBody = {
        //     ...formData,
        //     expiryDate: formData.expiryDate
        //         ? new Date(formData.expiryDate)
        //         : undefined,
        // };

        // try {
        //     await createCouponAction(submitData);
        //     onSuccess?.();
        // } catch (error) {
        //     console.error('Error creating coupon:', error);
        // }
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
                    placeholder="Add a description for the coupon..."
                    value={formData.description?.ar || ''}
                    // onChange={(e) => handleDescriptionChange('ar', e.target.value)}
                    onChange={(e) => setFormData((prev: CreateCouponBody) => ({
                        ...prev,
                        description: { ...prev.description, ar: e.target.value }
                    }))}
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
                    // onChange={(e) => handleDescriptionChange('en', e.target.value)}
                    onChange={(e) => setFormData((prev: CreateCouponBody) => ({
                        ...prev,
                        description: { ...prev.description, en: e.target.value }
                    }))}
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
                        formData.expiryDate
                            ? new Date(formData.expiryDate).toISOString().split('T')[0]
                            : ''
                    }
                    onChange={(e) =>
                        setFormData((prev) => ({
                            ...prev,
                            expiryDate: e.target.value
                                ? new Date(e.target.value)
                                : undefined,
                        }))
                    }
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
                    Create Coupon
                </Button>
            </div>
        </form>
    );
}
