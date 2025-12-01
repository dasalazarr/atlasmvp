"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { ArrowRight, Play, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
    const [docsCount, setDocsCount] = useState(0);
    const [latencyCount, setLatencyCount] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDocsCount(1300);
            setLatencyCount(1.2);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse" />
                <div className="absolute top-40 right-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 mb-6">
                            <Zap className="w-3 h-3 mr-1 text-amber-500" />
                            Case Study: Enterprise RAG Implementation
                        </span>
                        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-slate-900 mb-6">
                            Atlas – LLM Knowledge Brain for a{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                Multinational Operator
                            </span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto text-balance">
                            Turning scattered documentation across multiple countries into a fast, secure, and <span className="font-semibold text-slate-900">efficiency-optimized</span> AI assistant.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                    >
                        <Button
                            size="lg"
                            className="group bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-blue-900/20"
                            onClick={() => document.getElementById("efficiency-simulator")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            <Play className="w-4 h-4 mr-2 fill-current" />
                            Launch Efficiency Simulator
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="group"
                            onClick={() => document.getElementById("context")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Explore the Case Study
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-200 pt-8"
                    >
                        <div>
                            <div className="text-3xl font-bold text-slate-900 font-mono">
                                {docsCount > 0 ? (
                                    <CountUp end={1300} duration={2} suffix="k+" />
                                ) : (
                                    "0"
                                )}
                            </div>
                            <div className="text-sm text-slate-500 mt-1">Docs Indexed</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-slate-900 font-mono">
                                {latencyCount > 0 ? (
                                    <CountUp end={1.2} duration={2} decimals={1} suffix="s" />
                                ) : (
                                    "0"
                                )}
                            </div>
                            <div className="text-sm text-slate-500 mt-1">Median Latency</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-slate-900 font-mono">4.7</div>
                            <div className="text-sm text-slate-500 mt-1">CSAT Score</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-slate-900 font-mono">90%</div>
                            <div className="text-sm text-slate-500 mt-1">Auto-resolution</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// Simple CountUp component for animation
function CountUp({ end, duration, suffix = "", decimals = 0 }: { end: number; duration: number; suffix?: string; decimals?: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / (duration * 1000), 1);

            setCount(percentage * end);

            if (progress < duration * 1000) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration]);

    return (
        <>
            {count.toFixed(decimals).replace(/\.0+$/, "")}
            {suffix}
        </>
    );
}
