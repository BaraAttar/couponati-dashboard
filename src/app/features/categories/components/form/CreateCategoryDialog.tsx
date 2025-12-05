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
import CreateCategoryForm from './CreateCategoryForm'

const CreateCategoryDialog = () => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <AnimationButton>Create Category +</AnimationButton>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Create a new category</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <CreateCategoryForm onSuccess={() => setOpen(false)} />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default CreateCategoryDialog