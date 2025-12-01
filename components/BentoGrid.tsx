import { Card } from "./ui/Card";
import { Search, Code, Shield, Layers } from "lucide-react";

export default function BentoGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {/* Large item - Discovery */}
            <Card className="md:col-span-2 p-6 hoverEffect bg-gradient-to-br from-white to-blue-50/50">
                <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        <Search className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">PHASE 01</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Discovery & Design</h3>
                <p className="text-slate-600 text-sm">
                    Conducted stakeholder interviews across 4 countries to map data sources. Designed the RAG architecture selecting Qdrant for vector storage and defining the metadata strategy for RBAC.
                </p>
            </Card>

            {/* Small item - Tech Stack */}
            <Card className="p-6 hoverEffect flex flex-col justify-between">
                <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                        <Layers className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">STACK</span>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                        {["Next.js", "Python", "LangChain", "Qdrant", "Postgres", "OpenAI"].map((tech) => (
                            <span key={tech} className="px-2 py-1 bg-slate-100 rounded text-xs font-mono text-slate-600">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Small item - Execution */}
            <Card className="p-6 hoverEffect">
                <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        <Code className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">PHASE 02</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Execution</h3>
                <p className="text-slate-600 text-sm">
                    Managed the roadmap and cross-functional teams. Implemented agile sprints and weekly demos to maintain momentum.
                </p>
            </Card>

            {/* Large item - Governance */}
            <Card className="md:col-span-2 p-6 hoverEffect bg-gradient-to-br from-white to-amber-50/50">
                <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                        <Shield className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">PHASE 03</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Governance & Safety</h3>
                <p className="text-slate-600 text-sm">
                    Embedded safety from day one. Implemented PII detection, strict role-based access control (RBAC), and a risk matrix aligned with the EU AI Act.
                </p>
            </Card>
        </div>
    );
}
