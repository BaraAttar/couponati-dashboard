'use client';

import { useStoreById } from "../../hooks/useStoreById";
import StoreDetailesSkeleton from "./StoreDetailesSkeleton";
import StoreDetailesError from "./StoreDetailesError";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Badge } from "@/components/ui/badge";

interface StoreDetailesProps {
    storeId: string;
}

export default function StoreDetailes({ storeId }: StoreDetailesProps) {
    const { store, loading, error } = useStoreById(storeId);

    if (loading) return <StoreDetailesSkeleton />;
    if (error && !loading && !store) return <StoreDetailesError error={error as string} />


    console.log(store);

    if (store) return (
        <div className="w-full space-y-6 pb-8">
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
                                    <p className="text-sm font-semibold">{store.coupons.length}</p>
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
        </div>
    )
}
