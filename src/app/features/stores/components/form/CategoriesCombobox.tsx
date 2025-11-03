'use client'

import { useId, useState, useEffect } from 'react'

import { CheckIcon, ChevronsUpDownIcon, XIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/Button'
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useCategoriesController } from '../../../categories/hooks/useCategoriesController'
import { useCategoriesListStore } from '../../../categories/store/categories-list.store'

// const frameworks = [
//     { _id: 'react', name: 'React' },
//     { _id: 'nextjs', name: 'Nextjs' },
//     { _id: 'angular', name: 'Angular' },
//     { _id: 'vue', name: 'VueJS' },
//     { _id: 'django', name: 'Django' },
//     { _id: 'astro', name: 'Astro' },
//     { _id: 'remix', name: 'Remix' },
//     { _id: 'svelte', name: 'Svelte' },
//     { _id: 'solidjs', name: 'SolidJS' },
//     { _id: 'qwik', name: 'Qwik' }
// ]

interface CategoriesComboboxProps {
    value?: string[]
    onChange?: (values: string[]) => void
}

export default function CategoriesCombobox({ value = [], onChange }: CategoriesComboboxProps) {
    const id = useId()
    const [open, setOpen] = useState(false)
    const [expanded, setExpanded] = useState(false)
    const [selectedValues, setSelectedValues] = useState<string[]>(value)

    const { loadCategories } = useCategoriesController();
    const { categories } = useCategoriesListStore();

    useEffect(() => {
        if (!open) return;
        loadCategories();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open])

    // Sync with external value changes
    useEffect(() => {
        setSelectedValues(value)
    }, [value])

    const toggleSelection = (val: string) => {
        const newValues = selectedValues.includes(val)
            ? selectedValues.filter(v => v !== val)
            : [...selectedValues, val]

        setSelectedValues(newValues)
        onChange?.(newValues)
    }

    const removeSelection = (val: string) => {
        const newValues = selectedValues.filter(v => v !== val)
        setSelectedValues(newValues)
        onChange?.(newValues)
    }

    const maxShownItems = 2
    const visibleItems = expanded ? selectedValues : selectedValues.slice(0, maxShownItems)
    const hiddenCount = selectedValues.length - visibleItems.length

    return (
        <div className='w-full space-y-2'>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        id={id}
                        variant='outline'
                        role='combobox'
                        aria-expanded={open}
                        type='button'
                        className='h-auto min-h-8 w-full justify-between hover:bg-transparent'
                    >
                        <div className='flex flex-wrap items-center gap-1 pr-2.5'>
                            {selectedValues.length > 0 ? (
                                <>
                                    {visibleItems.map(val => {
                                        const framework = categories.find(c => c._id === val)

                                        return framework ? (
                                            <Badge key={val} variant='outline'>
                                                {framework.name}
                                                <Button
                                                    variant='ghost'
                                                    size='icon'
                                                    className='size-4'
                                                    type='button'
                                                    onClick={e => {
                                                        e.stopPropagation()
                                                        removeSelection(val)
                                                    }}
                                                    asChild
                                                >
                                                    <span>
                                                        <XIcon className='size-3' />
                                                    </span>
                                                </Button>
                                            </Badge>
                                        ) : null
                                    })}
                                    {hiddenCount > 0 || expanded ? (
                                        <Badge
                                            variant='outline'
                                            onClick={e => {
                                                e.stopPropagation()
                                                setExpanded(prev => !prev)
                                            }}
                                        >
                                            {expanded ? 'Show Less' : `+${hiddenCount} more`}
                                        </Badge>
                                    ) : null}
                                </>
                            ) : (
                                <span className='text-muted-foreground'>Select categories</span>
                            )}
                        </div>
                        <ChevronsUpDownIcon size={16} className='text-muted-foreground/80 shrink-0' aria-hidden='true' />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className='w-(--radix-popper-anchor-width) p-0'>
                    <Command>
                        <CommandInput placeholder='Search category...' />
                        <CommandList>
                            <CommandEmpty>No category found.</CommandEmpty>
                            <CommandGroup>
                                {categories.map(framework => (
                                    <CommandItem
                                        key={framework._id}
                                        value={framework.name}
                                        onSelect={() => toggleSelection(framework._id)}
                                    >
                                        <span className='truncate'>{framework.name}</span>
                                        {selectedValues.includes(framework._id) && (
                                            <CheckIcon size={16} className='ml-auto' />
                                        )}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    )
}
