"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, FileText, Shield, Cpu } from "lucide-react";
import { Card } from "./ui/Card";
import Mermaid from "./ui/Mermaid";

const tabs = [
    { id: "ingestion", label: "Ingestion", icon: FileText },
    { id: "indexing", label: "Indexing", icon: Database },
    { id: "rag", label: "RAG Flow", icon: Cpu },
    { id: "safety", label: "Safety", icon: Shield },
];

const content = {
    ingestion: {
        title: "ETL & Metadata Enrichment",
        description: "Documents from multiple sources flow through a robust pipeline.",
        details: [
            "PDF/PPT parsing with unstructured.io",
            "Recursive chunking (512 tokens)",
            "Metadata extraction (Dept, Date, Author)",
            "PII detection before storage",
        ],
        diagram: `graph LR
      A[📄 Docs] -->|Parse| B(⚙️ ETL)
      B --> C{Chunk}
      C -->|512t| D[🧱 Text]
      D --> E[🛡️ PII]
      style A fill:#fff,stroke:#333,stroke-width:1px
      style B fill:#e0f2fe,stroke:#0284c7,stroke-width:2px
      style E fill:#dcfce7,stroke:#16a34a,stroke-width:2px`,
    },
    indexing: {
        title: "Vector & Relational Storage",
        description: "Hybrid storage strategy for semantic search + RBAC.",
        details: [
            "Qdrant for dense vector embeddings (OpenAI text-3-large)",
            "Postgres for structured metadata & user permissions",
            "HNSW index for sub-50ms retrieval",
            "Namespace isolation per country",
        ],
        diagram: `graph LR
      A[🧱 Text] --> B(🧠 Embed)
      B --> C[🔢 Vecs]
      C --> D[(🗄️ DB)]
      style A fill:#fff,stroke:#333,stroke-width:1px
      style B fill:#f3e8ff,stroke:#9333ea,stroke-width:2px
      style D fill:#e0f2fe,stroke:#0284c7,stroke-width:2px`,
    },
    rag: {
        title: "Retrieval Augmented Generation",
        description: "The core query engine combining search and synthesis.",
        details: [
            "Query expansion & hypothetical document embeddings",
            "Hybrid search (Keyword + Semantic)",
            "Re-ranking with Cohere",
            "Strict citation enforcement in prompt",
        ],
        diagram: `graph LR
      U[👤 User] -->|Query| S(🔍 Search)
      S -->|Ctx| L(⚡ LLM)
      L -->|Ans| R[💬 Chat]
      style U fill:#fff,stroke:#333,stroke-width:1px
      style S fill:#e0f2fe,stroke:#0284c7,stroke-width:2px
      style L fill:#f3e8ff,stroke:#9333ea,stroke-width:2px`,
    },
    safety: {
        title: "Governance & Guardrails",
        description: "Ensuring compliance and preventing hallucinations.",
        details: [
            "Input/Output guardrails (Nemo)",
            "Hallucination detection loop",
            "Rate limiting per user/role",
            "Full audit trail of all queries",
        ],
        diagram: `graph LR
      I[Input] --> G{🛡️ Guard}
      G -->|Pass| L(⚡ LLM)
      L --> O{🛡️ Guard}
      O -->|Pass| R[Output]
      style G fill:#fef2f2,stroke:#dc2626,stroke-width:2px
      style O fill:#fef2f2,stroke:#dc2626,stroke-width:2px`,
    },
};

export default function ArchitectureTabs() {
    const [activeTab, setActiveTab] = useState<keyof typeof content>("ingestion");

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as keyof typeof content)}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === tab.id
                                    ? "bg-slate-900 text-white shadow-md"
                                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                                }`}
                        >
                            <Icon className="w-4 h-4 mr-2" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    <Card className="p-0 border-slate-200 shadow-lg overflow-hidden">
                        <div className="grid md:grid-cols-12 min-h-[400px]">
                            {/* Content Side */}
                            <div className="md:col-span-5 p-8 bg-white border-r border-slate-100">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                    {content[activeTab].title}
                                </h3>
                                <p className="text-slate-600 mb-6 text-sm">
                                    {content[activeTab].description}
                                </p>
                                <ul className="space-y-3">
                                    {content[activeTab].details.map((detail, index) => (
                                        <li key={index} className="flex items-start text-sm text-slate-700">
                                            <span className="mr-2 text-blue-600 mt-1">•</span>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Diagram Side */}
                            <div className="md:col-span-7 bg-slate-50 p-8 flex flex-col items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                <div className="relative z-10 w-full">
                                    <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-slate-200 shadow-sm">
                                        <Mermaid chart={content[activeTab].diagram} />
                                    </div>
                                    <div className="text-center mt-4">
                                        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                                            Live Architecture Diagram
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
