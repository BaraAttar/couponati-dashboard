"use client";

import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useId, useState } from "react"
import AnimationButton from "@/components/ui/button-tap-animation"
import { Switch } from "@/components/ui/switch"
import { CodeIcon } from "lucide-react"
import { CategoryType, UpdateCategoryBody } from "../../types/category.types"
import { useCategoryById } from "../../hooks/useCategoryById"
import { useUpdateCategory } from "../../hooks/useUpdateCategory"
// import LoadingCard from "./LoadingCard"

export default function UpdateCategoryForm({ categoryId }: { categoryId: string }) {
    const { category, loading } = useCategoryById(categoryId);

    // if (loading || !category) return <LoadingCard />;
    if (loading || !category) return (<div>Loading...</div>);

    return <AfterCategoryLoaded category={category} />;
}

// =========================
// بعد تحميل البيانات
// =========================

function AfterCategoryLoaded({ category }: { category: CategoryType }) {
    const id = useId();
    const { updateCategoryAction, loading: updating } = useUpdateCategory();

    const [formData, setFormData] = useState<UpdateCategoryBody>({
        id: category._id,
        name: category.name,
        active: category.active,
        order: category.order,
        icon: category.icon || "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateCategoryAction(formData);
    };

    return (
        <Card className="w-full max-w-sm">
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Update Category</CardTitle>
                    <CardDescription>Edit names and settings</CardDescription>

                    {/* Name fields */}
                    <div className='-mt-px flex' dir="ltr">
                        <div className='min-w-0 flex-1'>
                            <Input
                                id={`en-${id}`}
                                className='rounded-r-none'
                                placeholder="Name"
                                value={formData.name?.en}
                                onChange={(e) =>
                                    setFormData(prev => ({
                                        ...prev,
                                        name: { ...prev.name, en: e.target.value },
                                    }))
                                }
                            />
                        </div>
                        <div className='-ms-px min-w-0 flex-1'>
                            <Input
                                id={`ar-${id}`}
                                className='rounded-l-none'
                                placeholder="الاسم"
                                dir="rtl"
                                value={formData.name?.ar}
                                onChange={(e) =>
                                    setFormData(prev => ({
                                        ...prev,
                                        name: { ...prev.name, ar: e.target.value },
                                    }))
                                }
                            />
                        </div>
                    </div>

                    {/* Order */}
                    <CardTitle>Order</CardTitle>
                    <Input
                        type="number"
                        min={1}
                        placeholder="Sort order"
                        value={formData.order}
                        onChange={(e) =>
                            setFormData(prev => ({
                                ...prev,
                                order: Number(e.target.value),
                            }))
                        }
                    />

                    {/* Icon */}
                    <CardTitle>Icon URL</CardTitle>
                    <Input
                        type="text"
                        placeholder="https://cdn.example.com/icon.png"
                        value={formData.icon ?? ""}
                        onChange={(e) =>
                            setFormData(prev => ({
                                ...prev,
                                icon: e.target.value || null,
                            }))
                        }
                    />

                    {/* Active */}
                    <CardTitle>Active</CardTitle>
                    <div className="flex items-center justify-between rounded-md border px-4 py-2">
                        <Label htmlFor="active" className="flex items-center gap-2 text-sm">
                            <CodeIcon className="size-4" />
                            Active Category
                        </Label>
                        <Switch
                            id="active"
                            checked={formData.active}
                            onCheckedChange={(checked) =>
                                setFormData(prev => ({
                                    ...prev,
                                    active: checked,
                                }))
                            }
                        />
                    </div>
                </CardHeader>

                <CardFooter>
                    <AnimationButton type="submit" className="w-full" disabled={updating}>
                        {updating ? "Updating..." : "Save Changes"}
                    </AnimationButton>
                </CardFooter>
            </form>
        </Card>
    );
}
