interface SectionProps {
    id?: string;
    children: React.ReactNode;
    className?: string;
    background?: "white" | "gray";
}

export default function Section({ id, children, className = "", background = "white" }: SectionProps) {
    const bgClass = background === "gray" ? "bg-slate-50" : "bg-white";

    return (
        <section id={id} className={`py-16 sm:py-20 ${bgClass} ${className}`}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </section>
    );
}
