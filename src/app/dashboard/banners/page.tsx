import BannersTable from "@/app/features/banners/components/table/BannersTable";
import CreateBannerDialog from "@/app/features/banners/components/form/CreateBannerDialog";

export default function page() {
    return (
        <div className="m-2 md:mr-6 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-card p-3 rounded-xl">
                <h1 className="text-lg font-semibold px-2">Banners Management</h1>
                <CreateBannerDialog />
            </div>

            <div className="flex-1">
                <BannersTable />
            </div>
        </div>
    )
}