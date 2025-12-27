export interface KPIStats {
    stores: number;
    coupons: number;
    users: number;
    totalActions: number;
}

export interface ChartDataPoint {
    date: string; // Date string YYYY-MM-DD
    totalViews: number;
    totalActions: number;
}

export interface DashboardData {
    kpi: KPIStats;
    chart: ChartDataPoint[];
}

export interface DashboardResponse {
    success: boolean;
    data: DashboardData;
}

export interface TopCouponItem {
    id: string;
    storeName: string;
    storeIcon?: string;
    code: string;
    totalActions: number;
}

export interface TopCouponsResponse {
    success: boolean;
    data: TopCouponItem[];
}

export type TopCouponsFilter = 'all' | 'current_month' | 'last_month';