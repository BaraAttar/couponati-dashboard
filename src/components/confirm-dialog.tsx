"use client";

import { Loader, Trash2Icon, TriangleAlertIcon } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";

interface ConfirmDialogProps {
    // trigger: React.ReactNode;
    onConfirm: () => void | Promise<void>;
    loading?: boolean;
    entityType?: string;
    title?: string;
    description?: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    variant?: "default" | "destructive";
}

export function ConfirmDialog({
    // trigger,
    onConfirm,
    loading = false,
    entityType = "item",
    title = "Are you absolutely sure?",
    description,
    confirmText = "Delete",
    cancelText = "Cancel",
    variant = "destructive",
}: ConfirmDialogProps) {
    const [open, setOpen] = useState(false);

    const handleConfirm = async () => {
        await onConfirm();
        setOpen(false);
    };

    // ✅ نجهز النص هنا لضمان وجود قيمة دائماً
    const finalDescription = description ? description : (
        <>
            This action cannot be undone. This will permanently delete this <span className="font-bold text-foreground">{entityType}</span> and remove the data from our servers.
        </>
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost" size="icon" className=" bg-transparent hover:bg-red-50 hover:text-red-600 transition-all duration-200">
                    <Trash2Icon size={18} strokeWidth={1.5} />
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]" showCloseButton={!loading}>
                <DialogHeader className="flex flex-col items-center sm:text-center gap-2"> {/* gap-2 مهم للمسافات */}

                    <div className='bg-destructive/10 mb-2 flex size-12 items-center justify-center rounded-full'>
                        <TriangleAlertIcon className='text-destructive size-6' />
                    </div>

                    <DialogTitle>{title}</DialogTitle>

                    {/* ✅ تأكدنا من تمرير النص، وأضفنا لون احتياطي للتجربة */}
                    <DialogDescription className="text-center text-muted-foreground block">
                        {finalDescription}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="w-full flex-row gap-2 justify-end mt-4">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                        disabled={loading}
                        className="flex-1 sm:flex-none"
                    >
                        {cancelText}
                    </Button>

                    <Button
                        onClick={handleConfirm}
                        disabled={loading}
                        className={`flex-1 sm:flex-none ${variant === "destructive"
                            ? "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive"
                            : ""
                            }`}
                    >
                        {loading ? (
                            <>
                                <Loader className="animate-spin mr-2 h-4 w-4" />
                                Processing...
                            </>
                        ) : (
                            confirmText
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}