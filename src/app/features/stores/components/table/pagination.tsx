import { buttonVariants } from '@/components/ui/Button'
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
} from '@/components/ui/pagination'

import { cn } from '@/lib/utils'
import { useStoresController } from '../../hooks/useStoresController'

const PaginationWithPrimaryButton = () => {
    const { loadStores, page, remainingPages, nextPage, previousPage } = useStoresController();

    function onPageNumberClickd(params: number) {
        if (params <= 0) return
        loadStores({ page: params })
        console.log("onPageNumberClickd:", params);
    }

    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious onClick={() => { previousPage() }} />
                </PaginationItem>
                <PaginationItem>
                    {page - 2 <= 0 ? "" : <PaginationLink onClick={() => { onPageNumberClickd(page - 2) }} >{page === 1 ? "..." : page - 2}</PaginationLink>}

                    <PaginationLink onClick={() => { onPageNumberClickd(page - 1) }} >{page === 1 ? "..." : page - 1}</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink

                        isActive
                        className={cn(
                            buttonVariants({
                                variant: 'default',
                                size: 'icon'
                            }),
                            'hover:!text-primary-foreground dark:bg-primary dark:text-primary-foreground dark:hover:text-primary-foreground dark:hover:bg-primary/90 !shadow-none dark:border-transparent'
                        )}
                    >
                        {page}
                    </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    {remainingPages >= 1 ? <PaginationLink onClick={() => { onPageNumberClickd(page + 1) }} >{page + 1}</PaginationLink> : ""}
                    {remainingPages >= 2 ? <PaginationLink onClick={() => { onPageNumberClickd(page + 2) }} >{page + 2}</PaginationLink> : ""}
                </PaginationItem>
                <PaginationItem>
                    <PaginationNext onClick={() => { nextPage() }} />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    )
}

export default PaginationWithPrimaryButton
