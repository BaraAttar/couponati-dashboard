"use client"
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { useEffect } from 'react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { useCategoriesListStore } from '../../store/categories-list.store'
import { useCategoriesController } from '../../hooks/useCategoriesController'
import CategoriesTableSkeleton from './CategoriesTableSkeleton'
import type { CategoriesListType } from '../../types/category.types'
import { useCategoryFormStore } from '../../store/category-form.store'

const CategoriesTable = () => {
    const { categories } = useCategoriesListStore() as { categories: CategoriesListType[] };
    const { loadCategories, loading, error } = useCategoriesController();

    const { setUpdate } = useCategoryFormStore();

    useEffect(() => {
        loadCategories()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    if (loading) return <CategoriesTableSkeleton />
    if (error) return <div className="text-red-500">{error}</div>

    return (
        <div className="w-full overflow-x-auto">
            <div className=" [&>div]:bg-card min-w-[600px] [&>div]:rounded-sm [&>div]:border">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead></TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Active</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.map((cat: CategoriesListType) => (
                            <TableRow key={cat._id} className="has-data-[state=checked]:bg-muted/50">
                                {/* Order */}
                                <TableCell className='flex justify-center align-middle'>{cat.order ?? "-"}</TableCell>
                                {/* Name */}
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="rounded-sm">
                                            <div className="h-10 w-10 rounded-sm bg-muted animate-pulse" />
                                            {/* <AvatarImage src={cat.icon ?? ""} alt={cat.name ?? ""} /> */}
                                        </Avatar>
                                        <div>
                                            <div className="font-medium">{cat.name}</div>
                                            <span className="text-muted-foreground mt-0.5 text-xs">
                                                ID: {cat._id}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                {/* Active */}
                                <TableCell>{cat.active ? "Yes" : "No"}</TableCell>
                                {/* Date */}
                                <TableCell>
                                    {cat.createdAt
                                        ? new Date(cat.createdAt).toLocaleDateString("en-US", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })
                                        : "-"}
                                </TableCell>
                                <TableCell className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="rounded-full"
                                        aria-label={`category-${cat._id}-edit`}
                                        onClick={() => setUpdate(cat._id)}
                                    >
                                        <PencilIcon size={18} strokeWidth={1.5} />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-full" aria-label={`category-${cat._id}-remove`}>
                                        <Trash2Icon size={18} strokeWidth={1.5} />
                                    </Button>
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