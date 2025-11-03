import SearchBar from "@/app/features/stores/components/SearchBar";
import { StoreFormWrapper } from "@/app/features/stores/components/StoreFormWrapper";
import StoresTable from "@/app/features/stores/components/StoresTable";

export default function page() {
    return (
        <div className="m-2 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div>
                <SearchBar />
                <StoresTable />
            </div>
            <StoreFormWrapper />
        </div>
    )
}
