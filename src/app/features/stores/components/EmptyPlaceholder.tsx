import { Plus } from 'lucide-react'

import {
    Empty,
    EmptyContent,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import AnimationButton from '@/components/ui/button-tap-animation'
import { useStoreFormStore } from '../store/store-form.store'

export function EmptyPlaceholder() {
    const { setIsEmpty } = useStoreFormStore()
    return (
        <Empty className="bg-card">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Plus />
                </EmptyMedia>
                <EmptyTitle>Crate a new store</EmptyTitle>
            </EmptyHeader>
            <EmptyContent>
                <AnimationButton
                    onClick={() => setIsEmpty(false)}
                    size="sm">
                    Crate Store
                </AnimationButton>
            </EmptyContent>
        </Empty>
    )
}
