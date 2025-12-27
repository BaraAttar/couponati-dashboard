"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { ChartDataPoint } from "../types/dashboard.types";

// 1. تعريف إعدادات المخطط (الألوان والتسميات)
const chartConfig = {
    views: {
        label: "Page Views",
        color: "hsl(var(--chart-1))", // يستخدم ألوان الثيم (تأكد أن globals.css يحتوي عليها)
    },
    actions: {
        label: "Interactions",
        color: "hsl(var(--chart-2))",
    },
} satisfies ChartConfig;

interface AnalyticsChartProps {
    data: ChartDataPoint[];
}

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
    return (
        <Card className="col-span-4 lg:col-span-3">
            <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>
                    Comparing views vs. actions over the last 30 days
                </CardDescription>
            </CardHeader>
            <CardContent>
                {/* 2. استخدام ChartContainer لضبط الحجم والثيم */}
                <ChartContainer config={chartConfig} className="aspect-auto h-[350px] w-full">
                    <AreaChart
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                            top: 12,
                            bottom: 12
                        }}
                    >
                        {/* الخلفية المخططة */}
                        <CartesianGrid vertical={false} />

                        {/* محور السينات */}
                        <XAxis
                            dataKey="_id"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            minTickGap={32}
                            tickFormatter={(value) => {
                                const date = new Date(value);
                                return date.toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                });
                            }}
                        />

                        {/* 3. التلميح المخصص من Shadcn */}
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />

                        {/* التدرج اللوني للمساحات */}
                        <defs>
                            <linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-views)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--color-views)" stopOpacity={0.1} />
                            </linearGradient>
                            <linearGradient id="fillActions" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-actions)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--color-actions)" stopOpacity={0.1} />
                            </linearGradient>
                        </defs>

                        {/* المساحات (Areas) */}
                        <Area
                            dataKey="totalViews"
                            type="natural"
                            fill="url(#fillViews)"
                            fillOpacity={0.4}
                            stroke="var(--color-views)"
                            stackId="a"
                        />
                        <Area
                            dataKey="totalActions"
                            type="natural"
                            fill="url(#fillActions)"
                            fillOpacity={0.4}
                            stroke="var(--color-actions)"
                            stackId="a"
                        />

                        {/* مفتاح الرسم البياني */}
                        <ChartLegend content={<ChartLegendContent />} />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}