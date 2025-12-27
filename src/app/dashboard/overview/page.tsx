"use client";

import { useDashboardController } from "@/app/features/dashboard/hooks/useDashboardController";
import KPICard from "@/app/features/dashboard/components/KPICard";
import DashboardSkeleton from "@/app/features/dashboard/components/DashboardSkeleton";
import { MousePointerClick, Store, Tag, Users } from "lucide-react";
import AnimationButton from "@/components/ui/button-tap-animation";
import TopCouponsList from "@/app/features/dashboard/components/TopCouponsList";
import { ChartAreaInteractive } from "@/app/features/dashboard/components/chart-area-interactive";

export default function DashboardPage() {
    const { stats, chartData, isLoading, error, refresh } = useDashboardController();

    if (isLoading) return <div className="p-4"><DashboardSkeleton /></div>;

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
                <p className="text-red-500 font-medium">Error loading dashboard data</p>
                <AnimationButton onClick={refresh} variant="outline">
                    Retry
                </AnimationButton>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted-foreground">
                        Welcome back! Heres whats happening today.
                    </p>
                </div>
                <div className="text-sm text-muted-foreground hidden md:block">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* KPI Stats */}
            {stats && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <KPICard
                        title="Total Active Stores"
                        value={stats.stores}
                        icon={Store}
                        // className="border-l-4 border-l-blue-500"
                        iconClassName="text-blue-500 bg-blue-100 dark:bg-blue-900/20"
                    />
                    <KPICard
                        title="Active Coupons"
                        value={stats.coupons}
                        icon={Tag}
                        // className="border-l-4 border-l-purple-500"
                        iconClassName="text-purple-500 bg-purple-100 dark:bg-purple-900/20"
                    />
                    <KPICard
                        title="Total Users"
                        value={stats.users}
                        icon={Users}
                        // className="border-l-4 border-l-orange-500"
                        iconClassName="text-orange-500 bg-orange-100 dark:bg-orange-900/20"
                    />
                    <KPICard
                        title="Total Interactions"
                        value={stats.totalActions.toLocaleString()}
                        icon={MousePointerClick}
                        // className="border-l-4 border-l-green-500"
                        iconClassName="text-green-500 bg-green-100 dark:bg-green-900/20"
                    />
                </div>
            )}

            {/* Charts Area */}
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">

                <div className="md:col-span-2 lg:col-span-3">
                    <ChartAreaInteractive data={chartData} />
                </div>

                <div className="md:col-span-1 lg:col-span-1">
                    <TopCouponsList />
                </div>

            </div>
        </div>
    );
}