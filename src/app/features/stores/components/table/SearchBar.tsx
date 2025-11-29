'use client'

import { useId, useState } from 'react'
import { useDebouncedCallback } from 'use-debounce';

import { LoaderCircleIcon, SearchIcon } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { useStoresController } from '../../hooks/useStoresController';


export default function SearchBar() {
    const [value, setValue] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { loadStores, refreshStores } = useStoresController();

    const id = useId()

    const debounced = useDebouncedCallback(
        (val: string) => {
            if (!val.trim()) {
                refreshStores()
                setIsLoading(false)
                return
            }

            loadStores({ name: val });
            setIsLoading(false);
        },
        500
    );


    return (
        <div className=' w-full max-w-xs space-y-2'>
            {/* <Label htmlFor={id}>Search input with loader</Label> */}
            <div className='relative'>
                <div className='text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50'>
                    <SearchIcon className='size-4' />
                    <span className='sr-only'>Search</span>
                </div>
                <Input
                    id={id}
                    type='search'
                    placeholder='Search...'
                    value={value}
                    onChange={e => {
                        const v = e.target.value
                        setValue(v)
                        setIsLoading(true)
                        debounced(v)
                    }}
                    className='peer bg-card px-9 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none'
                />
                {isLoading && (
                    <div className='text-muted-foreground pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3 peer-disabled:opacity-50'>
                        <LoaderCircleIcon className='size-4 animate-spin' />
                        <span className='sr-only'>Loading...</span>
                    </div>
                )}
            </div>
        </div>
    )
}

