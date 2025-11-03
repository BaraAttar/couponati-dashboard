import { Plus } from 'lucide-react'

import {
    Empty,
    EmptyContent,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import AnimationButton from '@/components/ui/button-tap-animation'
import { useCategoryFormStore } from '../store/category-form.store'

export function EmptyPlaceholder() {
    const { setIsEmpty } = useCategoryFormStore()
    return (
        <Empty className="bg-card">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Plus />
                </EmptyMedia>
                <EmptyTitle>Crate a new category</EmptyTitle>
            </EmptyHeader>
            <EmptyContent>
                <AnimationButton
                    onClick={() => setIsEmpty(false)}
                    size="sm">
                    Crate category
                </AnimationButton>
            </EmptyContent>
        </Empty>
    )
}
