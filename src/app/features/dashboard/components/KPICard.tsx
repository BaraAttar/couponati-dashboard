import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
    title: string;
    value: number | string;
    icon: LucideIcon;
    className?: string;
    iconClassName?: string;
}

export default function KPICard({ title, value, icon: Icon, className, iconClassName }: KPICardProps) {
    return (
        <Card className={className}>
            <CardContent className="p-6 flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                        {title}
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight">
                        {value}
                    </h3>
                </div>
                <div className={`p-3 rounded-full bg-opacity-10 ${iconClassName}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </CardContent>
        </Card>
    );
}