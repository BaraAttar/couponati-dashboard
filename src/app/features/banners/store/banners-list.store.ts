import { createListStore } from "../../shared/store/useListStore";
import { BannerType } from "../types/banner.types";

const useBannersListStoreOriginal = createListStore<BannerType>();

export function useBannersStore() {
    const banner = useBannersListStoreOriginal()

    return {
        banners: banner.items,
        setBanners: banner.setItems,
        addBanner: banner.addItem,
        updateBanner: banner.updateItem,
        deleteBanner: banner.deleteItem,
        markAsLoaded: banner.markAsLoaded,
        hasInitialLoad: banner.hasInitialLoad,
    }
}