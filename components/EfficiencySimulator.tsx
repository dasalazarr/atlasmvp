"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, ReferenceLine, Cell } from "recharts";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Zap, Clock, DollarSign, Settings2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MODELS = [
    { id: "gpt-4", name: "GPT-4 (Standard)", costPer1k: 0.03, latencyMs: 1200 },
    { id: "gpt-4-mini", name: "GPT-4 Mini", costPer1k: 0.01, latencyMs: 600 },
    { id: "llama-3-70b", name: "LLaMA-3 70B", costPer1k: 0.005, latencyMs: 800 },
    { id: "llama-3-8b", name: "LLaMA-3 8B", costPer1k: 0.001, latencyMs: 300 },
];

export default function EfficiencySimulator() {
    const [selectedModelId, setSelectedModelId] = useState("gpt-4");
    const [monthlyQueries, setMonthlyQueries] = useState(50000);
    const [compressionEnabled, setCompressionEnabled] = useState(false);

    const selectedModel = MODELS.find((m) => m.id === selectedModelId) || MODELS[0];

    const stats = useMemo(() => {
        const baselineMonthlyCost = monthlyQueries * selectedModel.costPer1k;
        const baselineLatency = selectedModel.latencyMs;

        const costReductionFactor = compressionEnabled ? 0.6 : 1;
        const latencyReductionFactor = compressionEnabled ? 0.65 : 1;

        const optimizedMonthlyCost = baselineMonthlyCost * costReductionFactor;
        const optimizedLatency = baselineLatency * latencyReductionFactor;

        const annualSavings = (baselineMonthlyCost - optimizedMonthlyCost) * 12;
        const latencyImprovement = compressionEnabled ? 35 : 0;

        return {
            baselineMonthlyCost,
            optimizedMonthlyCost,
            annualSavings,
            latencyImprovement,
            optimizedLatency,
        };
    }, [monthlyQueries, selectedModel, compressionEnabled]);

    const chartData = [
        {
            name: "Standard LLM",
            value: stats.baselineMonthlyCost,
            fill: "#94a3b8", // slate-400
        },
        {
            name: "Compressed Model",
            value: stats.optimizedMonthlyCost,
            fill: "url(#colorGradient)", // Gradient
        },
    ];

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);

    return (
        <Card className="overflow-hidden border-slate-200 shadow-xl bg-white">
            <div className="flex flex-col lg:flex-row min-h-[500px]">

                {/* Left Panel: Controls (30%) */}
                <div className="lg:w-[30%] bg-slate-50/80 border-r border-slate-100 p-6 flex flex-col">
                    <div className="flex items-center gap-2 mb-6">
                        <Settings2 className="w-4 h-4 text-slate-400" />
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Configuration</h3>
                    </div>

                    <div className="space-y-8 flex-1">
                        {/* Model Selector */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase mb-3">Target Model</label>
                            <select
                                value={selectedModelId}
                                onChange={(e) => setSelectedModelId(e.target.value)}
                                className="w-full rounded-md border-slate-200 bg-white shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2.5 px-3"
                            >
                                {MODELS.map((m) => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Queries Slider */}
                        <div>
                            <div className="flex justify-between mb-3">
                                <label className="text-xs font-semibold text-slate-500 uppercase">Monthly Queries</label>
                                <span className="text-xs font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                                    {monthlyQueries.toLocaleString()}
                                </span>
                            </div>
                            <input
                                type="range"
                                min="1000"
                                max="500000"
                                step="1000"
                                value={monthlyQueries}
                                onChange={(e) => setMonthlyQueries(Number(e.target.value))}
                                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
                            />
                        </div>

                        {/* Atlas Optimization Toggle */}
                        <div className="pt-4 border-t border-slate-200">
                            <label className="flex items-center justify-between cursor-pointer group">
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">Enable Atlas Optimization</span>
                                    <span className="text-xs text-slate-500">RAG + Caching + Smart Routing</span>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        className="sr-only"
                                        checked={compressionEnabled}
                                        onChange={() => setCompressionEnabled(!compressionEnabled)}
                                    />
                                    <div className={`block w-10 h-6 rounded-full transition-colors ${compressionEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
                                    <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${compressionEnabled ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Visualization (70%) */}
                <div className="lg:w-[70%] p-8 bg-white relative flex flex-col">

                    {/* Top Metrics Row */}
                    <div className="flex flex-wrap gap-8 mb-10 pb-6 border-b border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-50 rounded-lg text-green-600">
                                <DollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-xs text-slate-500 uppercase font-semibold">Annual Savings</div>
                                <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
                                    {formatCurrency(stats.annualSavings)}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-xs text-slate-500 uppercase font-semibold">Latency (p50)</div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
                                        {Math.round(stats.optimizedLatency)}ms
                                    </span>
                                    {compressionEnabled && (
                                        <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                                            -{stats.latencyImprovement}%
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <AnimatePresence>
                            {compressionEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="ml-auto"
                                >
                                    <Badge variant="success" className="px-3 py-1 text-sm shadow-sm border-green-200 bg-green-50 text-green-700">
                                        <Zap className="w-3 h-3 mr-1.5 fill-current" />
                                        Atlas Optimization Active
                                    </Badge>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Chart Area */}
                    <div className="flex-1 min-h-[300px] w-full relative">
                        <h4 className="absolute top-0 left-0 text-xs font-semibold text-slate-400 uppercase tracking-wider">Monthly Cost Projection</h4>

                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 40, right: 20, left: 20, bottom: 20 }} barSize={60}>
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#2563eb" stopOpacity={1} />
                                        <stop offset="100%" stopColor="#9333ea" stopOpacity={1} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                    dy={10}
                                />
                                <YAxis hide />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: number) => [formatCurrency(value), "Cost"]}
                                />
                                <ReferenceLine y={0} stroke="#e2e8f0" />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                    <LabelList
                                        dataKey="value"
                                        position="top"
                                        formatter={(val: any) => formatCurrency(Number(val))}
                                        style={{ fill: '#1e293b', fontSize: 14, fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}
                                        offset={10}
                                    />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                </div>
            </div>
        </Card>
    );
}
