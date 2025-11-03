import { CategoriesFormWrapper } from "@/app/features/categories/components/CategoriesFormWrapper";
import CategoriesTable from "@/app/features/categories/components/CategoriesTable";

export default function page() {
    return (
        <div className="m-2 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div>
                <CategoriesTable />
            </div>
            <CategoriesFormWrapper />
        </div>
    )
}
