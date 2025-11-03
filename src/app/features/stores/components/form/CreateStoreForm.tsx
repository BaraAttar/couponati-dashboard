"use client"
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
import { Textarea } from "@/components/ui/textarea"
import AnimationButton from "@/components/ui/button-tap-animation"
import CategoriesCombobox from "./CategoriesCombobox"
import { CodeIcon } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { StoreFormData } from "../../types/store.types"
import { useCreateStore } from "../../hooks/useCreateStore"

export default function CreateStoreForm() {
    const id = useId()
    const { createStore } = useCreateStore();

    const [formData, setFormData] = useState<StoreFormData>({
        name: {
            en: "test",
            ar: "تست"
        },
        description: {
            en: "test",
            ar: "تست"
        },
        category: [],
        icon: null,
        banner: null,
        link: "",
        active: true
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        createStore(formData);
    }

    return (
        <Card className="max-w-sm flex-1 min-w-[300px]">
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Create a new store</CardTitle>
                    <CardDescription>
                        Enter name in arabic and english
                    </CardDescription>
                    <div className='-mt-px flex' dir="ltr">
                        <div className='min-w-0 flex-1 focus-within:z-1'>
                            <Input
                                id={`en-${id}`}
                                className='rounded-r-none shadow-none'
                                placeholder="Name"
                                value={formData.name.en}
                                onChange={(e) => setFormData((prev: StoreFormData) => ({
                                    ...prev,
                                    name: { ...prev.name, en: e.target.value }
                                }))}
                            />
                        </div>
                        <div className='-ms-px min-w-0 flex-1 focus-within:z-1'>
                            <Input
                                id={`ar-${id}`}
                                className='rounded-l-none shadow-none'
                                placeholder="الاسم"
                                dir="rtl"
                                value={formData.name.ar}
                                onChange={(e) => setFormData((prev: StoreFormData) => ({
                                    ...prev,
                                    name: { ...prev.name, ar: e.target.value }
                                }))}
                            />
                        </div>
                    </div>
                    <CardTitle>Description</CardTitle>
                    <Textarea
                        placeholder="arabic description"
                        className="resize-none"
                        dir="rtl"
                        value={formData.description.ar}
                        onChange={(e) => setFormData((prev: StoreFormData) => ({
                            ...prev,
                            description: { ...prev.description, ar: e.target.value }
                        }))}
                    />
                    <Textarea
                        placeholder="english description"
                        className="resize-none"
                        value={formData.description.en}
                        onChange={(e) => setFormData((prev: StoreFormData) => ({
                            ...prev,
                            description: { ...prev.description, en: e.target.value }
                        }))}
                    />
                    <CardTitle>Store Categories</CardTitle>
                    <CategoriesCombobox
                        value={formData.category}
                        onChange={(category: string[]) => setFormData((prev: StoreFormData) => ({
                            ...prev,
                            category
                        }))}
                    />
                    <CardTitle>Icon</CardTitle>
                    <Input
                        id="icon"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFormData((prev: StoreFormData) => ({
                            ...prev,
                            icon: e.target.files?.[0] || null
                        }))}
                    />
                    <CardTitle>Banner</CardTitle>
                    <Input
                        id="banner"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFormData((prev: StoreFormData) => ({
                            ...prev,
                            banner: e.target.files?.[0] || null
                        }))}
                    />
                    <CardTitle>Link</CardTitle>
                    <div className='relative'>
                        <Input
                            id={id}
                            type='text'
                            placeholder='shadcnstudio.com'
                            className='peer pl-17'
                            value={formData.link}
                            onChange={(e) => setFormData((prev: StoreFormData) => ({
                                ...prev,
                                link: e.target.value
                            }))}
                        />
                        <span className='pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 text-sm peer-disabled:opacity-50'>
                            https://
                        </span>
                    </div>
                    <CardTitle>Active</CardTitle>
                    <div className="flex items-center justify-between rounded-md border px-4 py-2">
                        <Label htmlFor="active" className="flex items-center gap-2 text-sm">
                            <CodeIcon className="size-4" />
                            Active Store
                        </Label>
                        <Switch
                            id="active"
                            checked={formData.active}
                            onCheckedChange={(checked) => setFormData((prev: StoreFormData) => ({
                                ...prev,
                                active: checked
                            }))}
                        />
                    </div>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                    <AnimationButton type="submit" className="w-full">
                        Save
                    </AnimationButton>
                </CardFooter>
            </form>
        </Card>
    )
}