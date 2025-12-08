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
import UpdateBannerForm from './UpdateBannerForm'

const UpdateBannerDialog = ({ bannerId }: { bannerId: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant='ghost' size='icon' className="hover:text-blue-600">
                    <PencilIcon size={16} strokeWidth={1.5} />
                </Button>
            </DialogTrigger>
            <DialogContent className='flex max-h-[min(600px,80vh)] flex-col gap-0 p-0 sm:max-w-md'>
                <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='border-b px-6 py-4'>Update Banner</DialogTitle>
                    <ScrollArea className='flex max-h-full flex-col overflow-hidden'>
                        <UpdateBannerForm bannerId={bannerId} onSuccess={() => setOpen(false)} />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateBannerDialog