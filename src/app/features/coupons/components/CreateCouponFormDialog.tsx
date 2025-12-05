"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import AnimationButton from '@/components/ui/button-tap-animation'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import CreateCouponForm from './CreateCouponForm'

const CreateCouponDialog = ({ storeId }: { storeId: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <AnimationButton>
                    <Plus className="w-4 h-4" />
                    New Coupon
                </AnimationButton>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Create a new coupon</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <CreateCouponForm storeId={storeId} onSuccess={() => setOpen(false)} />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default CreateCouponDialog
