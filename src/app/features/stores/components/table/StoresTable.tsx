"use client"
import { PencilIcon, Trash2Icon, Loader } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useStoresListStore } from '../../store/stores-list.store'
import { useStoresController } from '../../hooks/useStoresController'
import { useEffect } from 'react'
import StoresTableSkeleton from './StoresTableSkeleton'
import { useStoreFormStore } from '../../store/store-form.store'
import PaginationWithPrimaryButton from './pagination'
import { useDeleteStore } from '../../hooks/useDeleteStore'
import { useRouter } from "next/navigation";
import UpdateStoreDialog from '../form/UpdateStoreDialog'

const StoresTable = () => {
    const router = useRouter();

    const { stores } = useStoresListStore();
    const { loadStores, loading, error } = useStoresController();
    const { deleteStoreAction, deletingStoreId } = useDeleteStore();

    useEffect(() => {
        loadStores();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (loading) {
        return <StoresTableSkeleton />
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    function handleDeletStore(id: string) {
        deleteStoreAction(id)
    }

    function handleShowStoreDetailes(id: string) {
        router.push(`/dashboard/stores/${id}`);

    }

    return (
        <div className='overflow-x-auto flex-1 bg-card rounded-xl'>
            <div className=' [&>div]:border-b'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent bg-gray-50'>
                            <TableHead className='p-4'>Product</TableHead>
                            <TableHead>active</TableHead>
                            <TableHead>coupons</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {stores.map(item => (
                            <TableRow key={item._id} className='has-data-[state=checked]:bg-muted/50'>
                                <TableCell>
                                    <div className='flex items-center gap-3 p-1'>
                                        <Avatar className='rounded-sm'>
                                            <AvatarImage src={item.icon ?? ""} alt={item.icon ?? ""} />
                                            {/* <AvatarFallback className='text-xs'>{item.fallback}</AvatarFallback> */}
                                        </Avatar>
                                        <div>
                                            <div
                                                className='font-medium cursor-pointer'
                                                onClick={() => { handleShowStoreDetailes(item._id) }} // TODO
                                            >{item.name}</div>
                                            <span className="text-muted-foreground mt-0.5 text-xs truncate block min-w-[50px] max-w-[400px]">
                                                {/* <span className="text-muted-foreground mt-0.5 text-xs truncate block"> */}
                                                {item.description}
                                            </span>
                                            {/* <span className='text-muted-foreground mt-0.5 text-xs'>{item.description}</span> */}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{item.active === true ? "true" : "false"}</TableCell>
                                <TableCell>{item.coupons?.length}</TableCell>
                                <TableCell className='flex items-center gap-1'>
                                    <UpdateStoreDialog storeId={item._id} />
                                    <Button
                                        variant='ghost'
                                        size='icon'
                                        className='rounded-full'
                                        aria-label={`product-${item._id}-remove`}
                                        onClick={() => handleDeletStore(item._id)}
                                    >
                                        {deletingStoreId === item._id ? <Loader className="animate-spin" size={18} strokeWidth={1.5} /> : <Trash2Icon size={18} strokeWidth={1.5} />}
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <br />
            <PaginationWithPrimaryButton />
            <br />
        </div>
    )
}

export default StoresTable
