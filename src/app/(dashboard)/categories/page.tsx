import { CategoriesFormWrapper } from "@/app/features/categories/components/form/CategoriesFormWrapper";
import CategoriesTable from "@/app/features/categories/components/table/CategoriesTable";

export default function page() {
    return (
        <div className="m-2 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
                <CategoriesTable />
            </div>
            <CategoriesFormWrapper />
        </div>
    )
}
