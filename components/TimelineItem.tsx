interface TimelineItemProps {
    phase: string;
    title: string;
    duration: string;
    items: string[];
}

export default function TimelineItem({ phase, title, duration, items }: TimelineItemProps) {
    return (
        <div className="relative pl-8 pb-12 last:pb-0">
            {/* Timeline line */}
            <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-slate-200 last:hidden"></div>

            {/* Timeline dot */}
            <div className="absolute left-0 top-2 -translate-x-[3px] w-2 h-2 rounded-full bg-blue-600"></div>

            <div>
                <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                    {phase}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">{title}</h3>
                <div className="text-sm text-slate-500 mb-3">{duration}</div>
                <ul className="space-y-2">
                    {items.map((item, index) => (
                        <li key={index} className="text-sm text-slate-600 flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
