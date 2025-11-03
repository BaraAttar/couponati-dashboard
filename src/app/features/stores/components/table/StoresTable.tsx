"use client"
import { PencilIcon, Trash2Icon } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useStoresListStore } from '../../store/stores-list.store'
import { useStoresController } from '../../hooks/useStoresController'
import { useEffect } from 'react'
import StoresTableSkeleton from './StoresTableSkeleton'
import { useStoreFormStore } from '../../store/store-form.store'

const StoresTable = () => {
    const { stores } = useStoresListStore();
    const { loadStores, loading, error } = useStoresController();
    const { setUpdate } = useStoreFormStore();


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

    return (
        <div className='overflow-x-auto flex-1'>
            <div className=' [&>div]:bg-card min-w-[600px] [&>div]:rounded-sm [&>div]:border'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent'>
                            <TableHead>Product</TableHead>
                            <TableHead>active</TableHead>
                            <TableHead>coupones</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {stores.map(item => (
                            <TableRow key={item._id} className='has-data-[state=checked]:bg-muted/50'>
                                <TableCell>
                                    <div className='flex items-center gap-3'>
                                        <Avatar className='rounded-sm'>
                                            <AvatarImage src={item.icon ?? ""} alt={item.icon ?? ""} />
                                            {/* <AvatarFallback className='text-xs'>{item.fallback}</AvatarFallback> */}
                                        </Avatar>
                                        <div>
                                            <div className='font-medium'>{item.name}</div>
                                            <span className="text-muted-foreground mt-0.5 text-xs truncate block min-w-[50px] max-w-[400px]">
                                                {/* <span className="text-muted-foreground mt-0.5 text-xs truncate block"> */}
                                                {item.description}
                                            </span>
                                            {/* <span className='text-muted-foreground mt-0.5 text-xs'>{item.description}</span> */}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{item.active === true ? "true" : "false"}</TableCell>
                                <TableCell>{item.coupons.length}</TableCell>
                                <TableCell className='flex items-center gap-1'>
                                    <Button
                                        variant='ghost'
                                        size='icon'
                                        className='rounded-full'
                                        aria-label={`product-${item._id}-edit`}
                                        onClick={() => setUpdate(item._id)}
                                    >
                                        <PencilIcon size={18} strokeWidth={1.5} />
                                    </Button>
                                    <Button variant='ghost' size='icon' className='rounded-full' aria-label={`product-${item._id}-remove`}>
                                        <Trash2Icon size={18} strokeWidth={1.5} />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            {/* <p className='text-muted-foreground mt-4 text-center text-sm'>Product Table</p> */}
        </div>
    )
}

export default StoresTable
