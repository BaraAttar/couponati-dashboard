"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Store as StoreIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useTopCouponsController } from "../hooks/useTopCouponsController";
import { TopCouponsFilter } from "../types/dashboard.types";

export default function TopCouponsList() {
    // استخدام الكونترولر بدلاً من استدعاء السيرفس مباشرة
    const { coupons, loading, filter, setFilter } = useTopCouponsController();

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="space-y-1">
                    <CardTitle className="text-base font-semibold">Top Coupons</CardTitle>
                    <CardDescription className="text-xs">
                        Most copied coupons
                    </CardDescription>
                </div>

                <Select
                    value={filter}
                    onValueChange={(val) => setFilter(val as TopCouponsFilter)}
                >
                    <SelectTrigger className="w-[110px] h-8 text-xs">
                        <SelectValue placeholder="Period" />
                    </SelectTrigger>
                    <SelectContent align="end">
                        <SelectItem value="all">All Time</SelectItem>
                        <SelectItem value="current_month">This Month</SelectItem>
                        <SelectItem value="last_month">Last Month</SelectItem>
                    </SelectContent>
                </Select>
            </CardHeader>

            <CardContent className="flex-1 overflow-auto">
                {loading ? (
                    <TopCouponsSkeleton />
                ) : coupons.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[200px] text-muted-foreground text-sm">
                        <StoreIcon className="w-8 h-8 mb-2 opacity-20" />
                        <p>No activity found</p>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {coupons.map((item, index) => (
                            <div key={item.id} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <Avatar className="h-9 w-9 border bg-white">
                                            <AvatarImage src={item.storeIcon || ""} alt={item.storeName} className="object-contain p-1" />
                                            <AvatarFallback className="bg-muted text-muted-foreground text-[10px]">
                                                {item.storeName?.[0]?.toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>

                                        <span className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold border-2 border-background
                                            ${index === 0 ? 'bg-yellow-500 text-white' :
                                                index === 1 ? 'bg-gray-400 text-white' :
                                                    index === 2 ? 'bg-orange-400 text-white' : 'bg-muted text-muted-foreground'}`
                                        }>
                                            {index + 1}
                                        </span>
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none truncate max-w-[100px]">
                                            {item.storeName}
                                        </p>
                                        <div className="flex items-center">
                                            <code className="relative rounded bg-muted/50 px-[0.3rem] py-[0.1rem] font-mono text-[10px] font-semibold text-primary group-hover:bg-primary/10 transition-colors">
                                                {item.code}
                                            </code>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-0.5">
                                    <Badge variant="secondary" className="gap-1 h-5 text-[10px] px-1.5 font-normal">
                                        <Copy className="h-2.5 w-2.5" />
                                        {item.totalActions.toLocaleString()}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function TopCouponsSkeleton() {
    return (
        <div className="space-y-5">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-9 w-9 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="h-3 w-12" />
                        </div>
                    </div>
                    <Skeleton className="h-5 w-12" />
                </div>
            ))}
        </div>
    );
}