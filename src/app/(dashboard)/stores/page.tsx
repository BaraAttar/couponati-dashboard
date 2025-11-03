import SearchBar from "@/app/features/stores/components/table/SearchBar";
import { StoreFormWrapper } from "@/app/features/stores/components/form/StoreFormWrapper";
import StoresTable from "@/app/features/stores/components/table/StoresTable";

export default function page() {
    return (
        <div className="m-2 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
                <SearchBar />
                <StoresTable />
            </div>
            <StoreFormWrapper />
        </div>
    )
}
