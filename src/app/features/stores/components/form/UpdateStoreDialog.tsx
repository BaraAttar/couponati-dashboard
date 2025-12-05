"use client"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import UpdateStoreForm from './UpdateStoreForm'
import { Button } from '@/components/ui/Button'
import { PencilIcon } from 'lucide-react'
import { useState } from 'react'

const UpdateStoreDialog = ({ storeId, onSuccess }: { storeId: string, onSuccess?: () => void }) => {
    const handleSuccess = () => {
        setOpen(false);
        onSuccess?.();
    }

    const [open, setOpen] = useState(false);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant='ghost'
                    size='icon'
                >
                    <PencilIcon size={18} strokeWidth={1.5} />
                </Button>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Update Store</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <UpdateStoreForm
                            storeId={storeId!}
                            onSuccess={handleSuccess}
                        />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateStoreDialog
