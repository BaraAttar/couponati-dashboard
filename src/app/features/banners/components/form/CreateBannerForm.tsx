"use client"

import { CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import AnimationButton from "@/components/ui/button-tap-animation"
import { Switch } from "@/components/ui/switch"
import { CodeIcon, Loader2 } from "lucide-react"
import { useCreateBanner } from "../../hooks/useCreateBanner"
import { CreateBannerBody } from "../../types/banner.types"

export default function CreateBannerForm({ onSuccess }: { onSuccess?: () => void }) {
    const { createBannerAction, loading } = useCreateBanner();

    const [formData, setFormData] = useState<CreateBannerBody>({
        name: "",
        image: "",
        link: "",
        active: true,
        order: 1,
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await createBannerAction(formData, onSuccess)
    }

    return (
        <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle>Create new Banner</CardTitle>
                <CardDescription>Enter banner details</CardDescription>

                {/* Name */}
                <div className="grid gap-2">
                    <Label htmlFor="name">Banner Name</Label>
                    <Input
                        id="name"
                        placeholder="e.g. Summer Sale"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        required
                    />
                </div>

                {/* Image URL */}
                <div className="grid gap-2">
                    <Label htmlFor="image">Image URL</Label>
                    <Input
                        id="image"
                        placeholder="https://example.com/banner.jpg"
                        value={formData.image}
                        onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                        required
                    />
                </div>

                {/* Link */}
                <div className="grid gap-2">
                    <Label htmlFor="link">Target Link (Optional)</Label>
                    <Input
                        id="link"
                        placeholder="https://store.com/offers"
                        value={formData.link || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
                    />
                </div>

                {/* Order */}
                <div className="grid gap-2">
                    <Label htmlFor="order">Order</Label>
                    <Input
                        id="order"
                        type="number"
                        min={1}
                        value={formData.order}
                        onChange={(e) => setFormData(prev => ({ ...prev, order: Number(e.target.value) }))}
                    />
                </div>

                {/* Active */}
                <CardTitle className="mt-2">Status</CardTitle>
                <div className="flex items-center justify-between rounded-md border px-4 py-2">
                    <Label htmlFor="active" className="flex items-center gap-2 text-sm">
                        <CodeIcon className="size-4" />
                        Active Banner
                    </Label>
                    <Switch
                        id="active"
                        checked={formData.active}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, active: checked }))}
                    />
                </div>
            </CardHeader>

            <CardFooter>
                <AnimationButton type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create
                </AnimationButton>
            </CardFooter>
        </form>
    )
}