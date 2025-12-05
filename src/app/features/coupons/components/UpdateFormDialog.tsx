"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useState } from 'react'
import { Edit2 } from 'lucide-react'
import UpdateCouponForm from './UpdateCouponForm'
import { Button } from '@/components/ui/Button'

const UpdateCouponDialog = ({ couponId }: { couponId: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => { }}>
                    <Edit2 className="w-4 h-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Update coupon</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <UpdateCouponForm couponId={couponId} onSuccess={() => setOpen(false)} />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateCouponDialog
