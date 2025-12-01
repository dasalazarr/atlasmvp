import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function Card({ children, className, hoverEffect = false }: CardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden",
                hoverEffect && "transition-all duration-300 hover:shadow-md hover:border-slate-300 hover:-translate-y-1",
                className
            )}
        >
            {children}
        </div>
    );
}
