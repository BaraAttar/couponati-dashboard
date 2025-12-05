"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/Button'
import { PencilIcon } from 'lucide-react'
import { useState } from 'react'
import UpdateCategoryForm from './UpdateCategoryForm'

const UpdateCategoryDialog = ({ categoryId }: { categoryId: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant='ghost'
                    size='icon'
                    className="bg-transparent hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
                >
                    <PencilIcon size={16} strokeWidth={1.5} />
                </Button>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Update Category</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <UpdateCategoryForm
                            categoryId={categoryId}
                            onSuccess={() => setOpen(false)}
                        />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateCategoryDialog