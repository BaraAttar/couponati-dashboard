"use client"
import { ImageIcon } from 'lucide-react'
import { useEffect } from 'react'

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { useBannersController } from '../../hooks/useBannersController'
import { useBannersStore } from '../../store/banners-list.store'
import BannersTableSkeleton from './BannersTableSkeleton'
import UpdateBannerDialog from '../form/UpdateBannerDialog'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { useDeleteBanner } from '../../hooks/useDeleteBanner'

const BannersTable = () => {
    const { banners } = useBannersStore()
    const { loadBanners, loading, error } = useBannersController();
    const { deleteBannerAction, deletingBannerId } = useDeleteBanner();

    useEffect(() => {
        loadBanners()
    }, [loadBanners])

    if (loading) return <BannersTableSkeleton />
    if (error) return <div className="text-red-500 p-4">{error}</div>

    return (
        <div className='overflow-x-auto flex-1 bg-card rounded-xl'>
            <div className=' [&>div]:border-b'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent bg-gray-50/50 border-b border-gray-100'>
                            <TableHead className='w-[80px] text-center'>#</TableHead>
                            <TableHead>Banner Details</TableHead>
                            <TableHead>Link</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {banners.map((banner) => (
                            <TableRow key={banner._id} className="has-data-[state=checked]:bg-muted/50 h-16 hover:bg-muted/30 transition-colors">
                                {/* Order */}
                                <TableCell className='text-center font-medium text-muted-foreground'>
                                    {banner.order}
                                </TableCell>

                                {/* Banner Info */}
                                <TableCell>
                                    <div className='flex items-center gap-4'>
                                        <div className="h-10 w-16 overflow-hidden rounded-md border bg-gray-50 relative">
                                            {/* Using standard img for rectangular banner preview, or Avatar */}
                                            {banner.image ? (
                                                <img
                                                    src={banner.image}
                                                    alt={banner.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="h-full w-full flex items-center justify-center text-gray-400">
                                                    <ImageIcon size={16} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <div className="font-semibold text-sm text-foreground">
                                                {banner.name}
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Link */}
                                <TableCell>
                                    {banner.link ? (
                                        <a href={banner.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[200px] block">
                                            {banner.link}
                                        </a>
                                    ) : <span className="text-xs text-muted-foreground">-</span>}
                                </TableCell>

                                {/* Status */}
                                <TableCell>
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border shadow-sm ${banner.active
                                            ? "bg-zinc-900 text-white border-zinc-800"
                                            : "bg-white text-zinc-500 border-zinc-200"
                                            }`}
                                    >
                                        <span className={`h-1.5 w-1.5 rounded-full ${banner.active ? "bg-green-400" : "bg-zinc-300"}`} />
                                        {banner.active ? "Active" : "Inactive"}
                                    </span>
                                </TableCell>

                                {/* Actions */}
                                <TableCell>
                                    <div className="flex items-center justify-center gap-2">
                                        <UpdateBannerDialog bannerId={banner._id} />
                                        <ConfirmDialog
                                            entityType="banner"
                                            title="Delete Banner"
                                            onConfirm={() => deleteBannerAction(banner._id)}
                                            loading={deletingBannerId === banner._id}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default BannersTable