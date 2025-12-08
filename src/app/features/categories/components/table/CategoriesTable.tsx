"use client"
import { CalendarIcon, Hash } from 'lucide-react'
import { useEffect } from 'react'

import { Avatar } from '@/components/ui/avatar'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { useCategoriesController } from '../../hooks/useCategoriesController'
import CategoriesTableSkeleton from './CategoriesTableSkeleton'
import type { CategoriesListType } from '../../types/category.types'
import UpdateCategoryDialog from '../form/UpdateCategoryDialog'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { useDeleteCategory } from '../../hooks/useDeleteCategory'
import { useCategoriesStore } from '../../store/categories-list.store'

const CategoriesTable = () => {
    const { categories } = useCategoriesStore()
    const { loadCategories, loading, error } = useCategoriesController();
    const { deleteCategoryAction, deletingCategoryId } = useDeleteCategory();


    useEffect(() => {
        loadCategories()
    }, [loadCategories])

    if (loading) return <CategoriesTableSkeleton />
    if (error) return <div className="text-red-500">{error}</div>

    return (
        <div className='overflow-x-auto flex-1 bg-card rounded-xl'>
            <div className=' [&>div]:border-b'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent bg-gray-50/50 border-b border-gray-100'>
                            <TableHead className='w-[80px] text-center'>#</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created At</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.map((cat: CategoriesListType) => (
                            <TableRow
                                key={cat._id}
                                className="has-data-[state=checked]:bg-muted/50 h-16 hover:bg-muted/30 transition-colors group"
                            >
                                {/* Order */}
                                <TableCell className='text-center font-medium text-muted-foreground'>
                                    {cat.order ?? "-"}
                                </TableCell>

                                {/* Name */}
                                <TableCell>
                                    <div className='flex items-center gap-4'>
                                        <Avatar className="h-10 w-10 rounded-lg border bg-gray-50">
                                            <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-400">
                                                <Hash size={16} />
                                            </div>
                                        </Avatar>

                                        <div className="flex flex-col gap-0.5">
                                            <div className="font-semibold text-sm text-foreground flex items-center gap-2">
                                                {cat.name}
                                            </div>
                                            <span className="text-xs text-muted-foreground">stores Count: {cat.storesCount}</span>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Status */}
                                <TableCell>
                                    <div className="flex items-center">
                                        <span
                                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border shadow-sm ${cat.active
                                                ? "bg-zinc-900 text-white border-zinc-800"
                                                : "bg-white text-zinc-500 border-zinc-200"
                                                }`}
                                        >
                                            <span className={`h-1.5 w-1.5 rounded-full ${cat.active ? "bg-green-400" : "bg-zinc-300"}`} />
                                            {cat.active ? "Active" : "Inactive"}
                                        </span>
                                    </div>
                                </TableCell>

                                {/* Created At */}
                                <TableCell>
                                    <div className="flex flex-col justify-center h-full">
                                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                            <CalendarIcon size={14} className="text-muted-foreground/70" />
                                            {cat.createdAt
                                                ? new Date(cat.createdAt).toLocaleDateString("en-GB", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                })
                                                : "-"}
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Actions */}
                                <TableCell>
                                    <div className="flex items-center justify-center gap-2">
                                        {/* Using the new UpdateCategoryDialog here */}
                                        <UpdateCategoryDialog categoryId={cat._id} />
                                        <ConfirmDialog
                                            entityType="category"
                                            title="Delete Category"
                                            onConfirm={() => deleteCategoryAction(cat._id)}
                                            loading={deletingCategoryId === cat._id}
                                        />

                                        {/* <Button
                                            variant="ghost"
                                            size="icon"
                                            className=" bg-transparent hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                                            aria-label={`category-${cat._id}-remove`}
                                        >
                                            <Trash2Icon size={16} strokeWidth={1.5} />
                                        </Button> */}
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

export default CategoriesTable