import CategoriesTable from "@/app/features/categories/components/table/CategoriesTable";
import CreateCategoryDialog from "@/app/features/categories/components/form/CreateCategoryDialog";

export default function page() {
    return (
        <div className="m-2 md:mr-6 flex flex-col space-y-4">
            <div className="flex justify-end bg-card p-3 rounded-xl">
                {/* You can add SearchBar here later if needed */}
                <CreateCategoryDialog />
            </div>

            <div className="flex-1">
                <CategoriesTable />
            </div>
        </div>
    )
}