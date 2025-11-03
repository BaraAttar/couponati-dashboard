"use client"

import React from "react"

const CategoriesTableSkeleton: React.FC = () => {
    return (
        <div className="w-full overflow-x-auto">
            <div className=" [&>div]:bg-card min-w-[600px] [&>div]:rounded-sm [&>div]:border">
                <div className="p-4">
                    {/* header placeholders */}
                    <div className="mb-4 flex items-center justify-between">
                        <div className="h-6 w-48 rounded bg-muted animate-pulse" />
                        <div className="h-6 w-24 rounded bg-muted animate-pulse" />
                    </div>

                    {/* rows */}
                    <div className="space-y-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between gap-4 rounded-md p-3"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-sm bg-muted animate-pulse" />
                                    <div className="space-y-2">
                                        <div className="h-4 w-40 rounded bg-muted animate-pulse" />
                                        <div className="h-3 w-56 rounded bg-muted animate-pulse" />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-4 w-12 rounded bg-muted animate-pulse" />
                                    <div className="h-4 w-8 rounded bg-muted animate-pulse" />
                                    <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoriesTableSkeleton