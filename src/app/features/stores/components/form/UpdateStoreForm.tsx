"use client";

import {
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AnimationButton from "@/components/ui/button-tap-animation";
import CategoriesCombobox from "./CategoriesCombobox";
import { CodeIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useState, useId, useEffect } from "react";
import { useUpdateStore } from "../../hooks/useUpdateStore";
import { StoreType, UpdateStoreBody } from "../../types/store.types";
import { useStoreDetailsController } from "../../hooks/useStoreById";
import UpdateStoreSkeleton from "./UpdateStoreSkeleton";

export default function UpdateStoreForm({ storeId, onSuccess }: { storeId: string, onSuccess?: () => void }) {
    // يجلب البيانات تلقائيا عن الاستدعاء

    const { store, loading, error, loadStore } = useStoreDetailsController();

    // 2. التحكم في متى يتم الجلب
    useEffect(() => {
        loadStore(storeId);
    }, [storeId, loadStore]);

    // 3. زر إعادة المحاولة (ميزة إضافية أصبحت سهلة الآن)
    if (error) {
        return (
            <div className="text-center">
                <p className="text-red-500 mb-2">{error}</p>
                <button onClick={() => loadStore(storeId)}>Retry</button>
            </div>
        );
    }

    if (loading || !store) return <UpdateStoreSkeleton />;


    return <AfterStoreDetailsLoaded store={store} onSuccess={onSuccess} />
}

function AfterStoreDetailsLoaded({ store, onSuccess }: { store: StoreType, onSuccess?: () => void; }) {
    const id = useId();
    const { updateStoreAction, loading: updating } = useUpdateStore();

    const [formData, setFormData] = useState<UpdateStoreBody>({
        id: store._id,
        name: store.name,
        description: store.description || { en: "", ar: "" },
        category: store.category.map((c) => c._id),
        icon: store.icon || null,
        banner: store.banner || null,
        link: store.link || null,
        active: store.active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateStoreAction(formData, onSuccess);
    };

    return (
        // <Card className="w-full max-w-sm min-w-[300px]">
        <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle>Update Store</CardTitle>
                <CardDescription>
                    Modify arabic & english names
                </CardDescription>

                {/* Name */}
                <div className="flex" dir="ltr">
                    <Input
                        id={`en-${id}`}
                        className="rounded-r-none"
                        placeholder="Name"
                        value={formData.name?.en || ""}
                        onChange={(e) =>
                            setFormData(prev => ({
                                ...prev,
                                name: { ...prev.name!, en: e.target.value }
                            }))
                        }
                    />
                    <Input
                        id={`ar-${id}`}
                        className="rounded-l-none"
                        placeholder="الاسم"
                        dir="rtl"
                        value={formData.name?.ar || ""}
                        onChange={(e) =>
                            setFormData(prev => ({
                                ...prev,
                                name: { ...prev.name!, ar: e.target.value }
                            }))
                        }
                    />
                </div>

                {/* Description */}
                <CardTitle>Description</CardTitle>
                <Textarea
                    dir="rtl"
                    placeholder="الوصف"
                    value={formData.description?.ar || ""}
                    onChange={(e) =>
                        setFormData(prev => ({
                            ...prev,
                            description: { ...prev.description!, ar: e.target.value }
                        }))
                    }
                />
                <Textarea
                    placeholder="Description"
                    value={formData.description?.en || ""}
                    onChange={(e) =>
                        setFormData(prev => ({
                            ...prev,
                            description: { ...prev.description!, en: e.target.value }
                        }))
                    }
                />

                {/* Categories */}
                <CardTitle>Store Categories</CardTitle>
                <CategoriesCombobox
                    value={formData.category ?? []}
                    onChange={(category: string[]) =>
                        setFormData(prev => ({ ...prev, category }))
                    }
                />

                {/* Icon */}
                <CardTitle>Icon URL</CardTitle>
                <Input
                    type="text"
                    value={formData.icon ?? ""}
                    placeholder="https://cdn.example.com/icon.png"
                    onChange={(e) =>
                        setFormData(prev => ({
                            ...prev,
                            icon: e.target.value
                        }))
                    }
                />

                {/* Banner */}
                <CardTitle>Banner URL</CardTitle>
                <Input
                    type="text"
                    value={formData.banner ?? ""}
                    placeholder="https://cdn.example.com/banner.png"
                    onChange={(e) =>
                        setFormData(prev => ({
                            ...prev,
                            banner: e.target.value
                        }))
                    }
                />

                {/* Link */}
                <CardTitle>Link</CardTitle>
                <Input
                    type="text"
                    value={formData.link ?? ""}
                    placeholder="https://store-link.com"
                    onChange={(e) =>
                        setFormData(prev => ({
                            ...prev,
                            link: e.target.value
                        }))
                    }
                />

                {/* Active */}
                <CardTitle>Active</CardTitle>
                <div className="flex items-center justify-between rounded-md border px-4 py-2">
                    <Label htmlFor="active" className="flex items-center gap-2 text-sm">
                        <CodeIcon className="size-4" />
                        Active Store
                    </Label>
                    <Switch
                        id="active"
                        checked={formData.active}
                        onCheckedChange={(checked) =>
                            setFormData(prev => ({ ...prev, active: checked }))
                        }
                    />
                </div>
            </CardHeader>
            <CardFooter>
                <AnimationButton className="w-full" type="submit" disabled={updating}>
                    {updating ? "Updating..." : "Save Changes"}
                </AnimationButton>
            </CardFooter>
        </form>
        // </Card>
    )
}
