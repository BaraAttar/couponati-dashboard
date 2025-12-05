"use client"
import { Trash2Icon, Loader, Store } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useStoresListStore } from '../../store/stores-list.store'
import { useStoresController } from '../../hooks/useStoresController'
import { useEffect } from 'react'
import StoresTableSkeleton from './StoresTableSkeleton'
import PaginationWithPrimaryButton from './pagination'
import { useDeleteStore } from '../../hooks/useDeleteStore'
import { useRouter } from "next/navigation";
import UpdateStoreDialog from '../form/UpdateStoreDialog'
import { ConfirmDialog } from '@/components/confirm-dialog'

const StoresTable = () => {
    const router = useRouter();

    const { stores } = useStoresListStore();
    const { loadStores, loading, error } = useStoresController();
    const { deleteStoreAction, deletingStoreId } = useDeleteStore();

    useEffect(() => {
        loadStores();
    }, [loadStores]);

    if (loading) {
        return <StoresTableSkeleton />
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    function handleDeleteStore(id: string) {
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

                                        {/* Store Icon */}
                                        <Avatar className='rounded-sm'>
                                            {item.icon ?
                                                <AvatarImage src={item.icon ?? ""} alt={item.icon ?? ""} />
                                                :
                                                <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-400 rounded-lg border">
                                                    <Store size={20} />
                                                </div>
                                            }
                                        </Avatar>

                                        {/* Store Name */}
                                        <div>
                                            <div
                                                className='font-medium cursor-pointer'
                                                onClick={() => { handleShowStoreDetailes(item._id) }}
                                            >{item.name}</div>
                                            <span className="text-muted-foreground mt-0.5 text-xs truncate block min-w-[50px] max-w-[400px]">
                                                {/* <span className="text-muted-foreground mt-0.5 text-xs truncate block"> */}
                                                {item.description}
                                            </span>
                                            {/* <span className='text-muted-foreground mt-0.5 text-xs'>{item.description}</span> */}
                                        </div>
                                    </div>
                                </TableCell>

                                {/* ✅ Active (تجميل الحالة) */}
                                <TableCell>
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${item.active
                                            ? "bg-zinc-900 text-white border-zinc-900" // خلفية داكنة ونص أبيض
                                            : "bg-white text-zinc-500 border-zinc-200"
                                            }`}
                                    >
                                        <span className={`h-1.5 w-1.5 rounded-full ${item.active ? "bg-green-400" : "bg-zinc-300"}`} />
                                        {item.active ? "Active" : "Inactive"}
                                    </span>
                                </TableCell>

                                <TableCell>{item.coupons?.length}</TableCell>

                                {/* Actions */}
                                <TableCell >
                                    <div className='flex items-center justify-center gap-2'>
                                        <UpdateStoreDialog storeId={item._id} />
                                        <ConfirmDialog
                                            entityType="store"
                                            title="Delete Store"
                                            onConfirm={() => handleDeleteStore(item._id)}
                                            loading={deletingStoreId === item._id}
                                        />
                                    </div>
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
