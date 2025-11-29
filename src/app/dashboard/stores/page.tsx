import SearchBar from "@/app/features/stores/components/table/SearchBar";
import StoresTable from "@/app/features/stores/components/table/StoresTable";
import CreateStoreDialog from "@/app/features/stores/components/form/CreateStoreDialog";

export default function page() {
    return (
        <div className="m-2 md:mr-6 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
                <div className=" flex justify-between bg-card p-3 mb-3 rounded-xl ">
                    <SearchBar />
                    <CreateStoreDialog />
                </div>
                <StoresTable />
            </div>
        </div>
    )
}
