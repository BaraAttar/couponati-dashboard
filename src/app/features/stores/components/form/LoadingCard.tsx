"use client";

import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

export default function LoadingCard() {
    return (
        <Card className="w-full max-w-sm min-w-[300px] animate-pulse">
            <CardHeader>
                <div className="h-4 w-1/2 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="h-10 w-full bg-gray-200 rounded"></div>
                <div className="h-10 w-full bg-gray-200 rounded"></div>
                <div className="h-16 w-full bg-gray-200 rounded"></div>
                <div className="h-10 w-full bg-gray-200 rounded"></div>
                <div className="h-10 w-full bg-gray-200 rounded"></div>
            </CardContent>

            <CardFooter>
                <div className="h-10 w-full bg-gray-300 rounded"></div>
            </CardFooter>
        </Card>
    );
}
