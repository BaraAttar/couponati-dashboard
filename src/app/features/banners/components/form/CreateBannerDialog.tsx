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
import CreateBannerForm from './CreateBannerForm'
import { Plus } from 'lucide-react'

const CreateBannerDialog = () => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <AnimationButton className='gap-2'>
                    <Plus className='w-4 h-4' />
                    Create Banner
                </AnimationButton>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Create a new banner</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <CreateBannerForm onSuccess={() => setOpen(false)} />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default CreateBannerDialog