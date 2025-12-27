"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogTitle
} from "@/components/ui/dialog";
import { ImageIcon, ImageOff, ZoomIn } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface ImageZoomDialogProps {
    src: string;
    alt: string;
    className?: string;
}

export function ImageZoomDialog({ src, alt, className }: ImageZoomDialogProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // حالة إذا لم يكن هناك رابط للصورة من الأساس
    if (!src) {
        return (
            <div className={cn("flex items-center justify-center bg-muted/50 text-muted-foreground rounded-lg border border-dashed", className)}>
                <ImageIcon size={20} className="opacity-50" />
            </div>
        );
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <div
                    className={cn(
                        "relative overflow-hidden rounded-lg border bg-muted shadow-sm group",
                        // إذا كان هناك خطأ، نمنع التفاعل وتغير المؤشر
                        hasError ? "cursor-not-allowed" : "cursor-zoom-in",
                        className
                    )}
                    onClick={(e) => {
                        // منع فتح النافذة إذا كانت الصورة تالفة
                        if (hasError) e.preventDefault();
                    }}
                >
                    {/* 1. Loading Skeleton */}
                    {isLoading && (
                        <Skeleton className="absolute inset-0 w-full h-full z-10" />
                    )}

                    {/* 2. Fallback Error State */}
                    {hasError && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted text-muted-foreground z-20">
                            <ImageOff size={20} />
                            <span className="text-[10px] mt-1">Error</span>
                        </div>
                    )}

                    {/* 3. The Image */}
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        className={cn(
                            "object-cover transition-transform duration-300 group-hover:scale-105",
                            isLoading ? "opacity-0" : "opacity-100" // إخفاء الصورة حتى تكتمل
                        )}
                        sizes="(max-width: 768px) 100px, 200px"
                        onLoadingComplete={() => setIsLoading(false)}
                        onError={() => {
                            setIsLoading(false);
                            setHasError(true);
                        }}
                    />

                    {/* 4. Hover Overlay (Zoom Icon) - يظهر فقط إذا لم يكن هناك خطأ */}
                    {!hasError && !isLoading && (
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md" size={24} />
                        </div>
                    )}
                </div>
            </DialogTrigger>

            {/* Zoomed View Content */}
            {!hasError && (
                <DialogContent className="max-w-5xl w-full border-none bg-transparent p-0 shadow-none overflow-hidden" showCloseButton={true}>
                    <DialogTitle className="sr-only">Zoomed Image: {alt}</DialogTitle>

                    <div className="relative w-full h-[85vh] flex items-center justify-center p-4">
                        {/* الخلفية الضبابية للتركيز */}
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm -z-10 rounded-xl" onClick={() => setIsOpen(false)} />

                        <Image
                            src={src}
                            alt={alt}
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                            sizes="90vw"
                        />
                    </div>
                </DialogContent>
            )}
        </Dialog>
    );
}