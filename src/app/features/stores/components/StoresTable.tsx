"use client"
import { PencilIcon, Trash2Icon } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useStoresListStore } from '../store/useStoresStore'
import { useStores } from '../hooks/useStores'
import { useEffect } from 'react'
import StoresTableSkeleton from './StoresTableSkeleton'

// const items = [
//     {
//         id: '1',
//         name: 'Chair',
//         description: 'Wooden Garden  Chair',
//         icon: 'https://cdn.shadcnstudio.com/ss-assets/products/product-1.png',
//         active: 'ture',
//         coupones: 2
//     },
//     {
//         id: '2',
//         name: 'Nike Shoes',
//         description: 'Jordan 1 Retro OG',
//         icon: 'https://cdn.shadcnstudio.com/ss-assets/products/product-2.png',
//         active: 'ture',
//         coupones: 1
//     },
//     {
//         id: '3',
//         name: 'OnePluse',
//         description: 'OnePlus 7 Pro',
//         icon: 'https://cdn.shadcnstudio.com/ss-assets/products/product-3.png',
//         active: 'false',
//         coupones: 5
//     },
//     {
//         id: '4',
//         name: 'Nintendo',
//         description: 'Nintendo Switch',
//         icon: 'https://cdn.shadcnstudio.com/ss-assets/products/product-4.png',
//         active: 'true',
//         coupones: 3

//     },
//     {
//         id: '5',
//         name: 'Apple Magic Mouse',
//         description: 'Apple Magic Mouse',
//         icon: 'https://cdn.shadcnstudio.com/ss-assets/products/product-5.png',
//         active: 'true',
//         coupones: 0

//     }
// ]

const StoresTable = () => {
    const { stores } = useStoresListStore();
    const { fetchStores, isFetched, loading, error } = useStores();

    useEffect(() => {
        if (!isFetched) {
            fetchStores();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isFetched]);

    if (loading) {
        return <StoresTableSkeleton />
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    return (
        <div className='w-full overflow-x-auto'>
            <div className=' [&>div]:bg-card min-w-[600px] [&>div]:rounded-sm [&>div]:border'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent'>
                            <TableHead className=''>Product</TableHead>
                            <TableHead className=''>active</TableHead>
                            <TableHead className=''>coupones</TableHead>
                            <TableHead className=''>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {stores.map(item => (
                            <TableRow key={item._id} className='has-data-[state=checked]:bg-muted/50'>
                                <TableCell>
                                    <div className='flex items-center gap-3'>
                                        <Avatar className='rounded-sm'>
                                            <AvatarImage src={item.icon} alt={item.icon} />
                                            {/* <AvatarFallback className='text-xs'>{item.fallback}</AvatarFallback> */}
                                        </Avatar>
                                        <div>
                                            <div className='font-medium'>{item.name}</div>
                                            <span className="text-muted-foreground mt-0.5 text-xs truncate block max-w-[400px]">
                                                {item.description}
                                            </span>
                                            {/* <span className='text-muted-foreground mt-0.5 text-xs'>{item.description}</span> */}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{item.active === true ? "true" : "false"}</TableCell>
                                <TableCell>{item.coupons.length}</TableCell>
                                <TableCell className='flex items-center gap-1'>
                                    <Button variant='ghost' size='icon' className='rounded-full' aria-label={`product-${item._id}-edit`}>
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
