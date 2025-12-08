"use client";

import { CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import AnimationButton from "@/components/ui/button-tap-animation"
import { Switch } from "@/components/ui/switch"
import { CodeIcon, Loader2 } from "lucide-react"
import { BannerType, UpdateBannerBody } from "../../types/banner.types"
import { useBannerById } from "../../hooks/useBannerById"
import { useUpdateBanner } from "../../hooks/useUpdateBanner"
import { Skeleton } from "@/components/ui/skeleton";

export default function UpdateBannerForm({ bannerId, onSuccess }: { bannerId: string, onSuccess?: () => void }) {
    const { banner, loading } = useBannerById(bannerId);

    if (loading || !banner) return <UpdateBannerSkeleton />;

    return <AfterBannerLoaded banner={banner} onSuccess={onSuccess} />;
}

function AfterBannerLoaded({ banner, onSuccess }: { banner: BannerType, onSuccess?: () => void }) {
    const { updateBannerAction, loading: updating } = useUpdateBanner();
    console.log(banner);

    const [formData, setFormData] = useState<UpdateBannerBody>({
        name: banner.name,
        image: banner.image,
        link: banner.link,
        active: banner.active,
        order: banner.order,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await updateBannerAction(banner._id, formData, onSuccess);
    };

    return (
        <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle>Update Banner</CardTitle>
                <CardDescription>Edit banner details</CardDescription>

                <div className="grid gap-2">
                    <Label>Name</Label>
                    <Input
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    />
                </div>

                <div className="grid gap-2">
                    <Label>Image URL</Label>
                    <Input
                        value={formData.image}
                        onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    />
                </div>

                <div className="grid gap-2">
                    <Label>Link</Label>
                    <Input
                        value={formData.link || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
                    />
                </div>

                <div className="grid gap-2">
                    <Label>Order</Label>
                    <Input
                        type="number"
                        min={1}
                        value={formData.order}
                        onChange={(e) => setFormData(prev => ({ ...prev, order: Number(e.target.value) }))}
                    />
                </div>

                <CardTitle className="mt-2">Status</CardTitle>
                <div className="flex items-center justify-between rounded-md border px-4 py-2">
                    <Label className="flex items-center gap-2 text-sm">
                        <CodeIcon className="size-4" />
                        Active Banner
                    </Label>
                    <Switch
                        checked={formData.active}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, active: checked }))}
                    />
                </div>
            </CardHeader>

            <CardFooter>
                <AnimationButton type="submit" className="w-full" disabled={updating}>
                    {updating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {updating ? "Updating..." : "Save Changes"}
                </AnimationButton>
            </CardFooter>
        </form>
    );
}

function UpdateBannerSkeleton() {
    return (
        <div className="p-6 space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    )
}