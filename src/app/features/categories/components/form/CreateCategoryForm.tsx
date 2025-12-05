"use client"

import {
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
import { CodeIcon, Loader2 } from "lucide-react"
import { useCreateCategory } from "../../hooks/useCreateCategory"
import { CreateCategoryBody } from "../../types/category.types"

// Accept onSuccess prop
export default function CreateCategoryForm({ onSuccess }: { onSuccess?: () => void }) {
    const id = useId()
    const { createCategoryAction, loading } = useCreateCategory(); // Get loading state

    const [formData, setFormData] = useState<CreateCategoryBody>({
        name: {
            en: "",
            ar: "",
        },
        active: true,
        order: 1,
        icon: null,
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await createCategoryAction(formData, onSuccess)
    }

    return (
        <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle>Create new Category</CardTitle>
                <CardDescription>
                    Enter arabic and english name
                </CardDescription>

                {/* Name */}
                <div className='-mt-px flex' dir="ltr">
                    <div className='min-w-0 flex-1'>
                        <Input
                            id={`en-${id}`}
                            className='rounded-r-none'
                            placeholder="Name (En)"
                            value={formData.name.en}
                            onChange={(e) =>
                                setFormData(prev => ({
                                    ...prev,
                                    name: { ...prev.name, en: e.target.value },
                                }))
                            }
                            required
                        />
                    </div>
                    <div className='-ms-px min-w-0 flex-1'>
                        <Input
                            id={`ar-${id}`}
                            className='rounded-l-none'
                            placeholder="الاسم (Ar)"
                            dir="rtl"
                            value={formData.name.ar}
                            onChange={(e) =>
                                setFormData(prev => ({
                                    ...prev,
                                    name: { ...prev.name, ar: e.target.value },
                                }))
                            }
                            required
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
                <AnimationButton type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save
                </AnimationButton>
            </CardFooter>
        </form>
    )
}