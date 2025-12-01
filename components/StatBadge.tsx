interface StatBadgeProps {
    children: React.ReactNode;
}

export default function StatBadge({ children }: StatBadgeProps) {
    return (
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-sm font-medium text-blue-900">
            {children}
        </div>
    );
}
