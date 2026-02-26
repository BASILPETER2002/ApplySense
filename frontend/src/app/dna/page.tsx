'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Link from 'next/link';
import { ShieldAlert, TrendingUp, TrendingDown, Target, Brain, Download, Cpu, Activity } from 'lucide-react';

export default function ExportDNAPage() {
    const {
        marketFitPercent,
        extractedSkills,
        offerProbability,
        momentumIndex,
        growthVelocity,
        automationRiskPercentage,
        cognitiveScores,
        latentSkills
    } = useAppStore();

    const dnaPayload = {
        version: '2.0.0',
        timestamp: new Date().toISOString(),
        candidateProfile: {
            marketFitScore: marketFitPercent,
            offerProbability: offerProbability,
            masterMomentumIndex: momentumIndex,
            extractedClusters: extractedSkills,
        },
        predictiveEngine: {
            growthVelocity,
            automationRiskPercentage,
            latentSkillsDiscovered: latentSkills,
            cognitiveScores
        },
        meta: {
            engine: 'ApplySense Intelligence v2.0',
            models: ['gemini-2.5-flash', 'apply-sense-predictive-engine'],
            dimensions: 768
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <header className="mb-12 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
                        <Cpu className="w-8 h-8 text-indigo-400" />
                        Career DNA <span className="text-indigo-500 font-light hidden sm:inline">v2.0</span>
                    </h1>
                    <p className="text-zinc-400">Live, multidimensional intelligence trajectory derived from your core vector.</p>
                </div>
                <Link href="/" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-sm font-medium rounded-lg transition-colors border border-zinc-700 text-white flex items-center gap-2">
                    ← <span className="hidden sm:inline">Back to Dashboard</span>
                </Link>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                {/* 1. Cognitive Radar (Mocked visual for now using simple flex layout) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="col-span-1 bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                        <Brain className="w-48 h-48" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-emerald-400" />
                        Behavioral Intelligence
                    </h3>

                    <div className="space-y-5 relative z-10">
                        {[
                            { label: 'Systems Thinking', val: cognitiveScores?.systems_thinking ?? 0.5, color: 'emerald' },
                            { label: 'Risk Appetite', val: cognitiveScores?.risk_appetite ?? 0.5, color: 'indigo' },
                            { label: 'Execution Bias', val: cognitiveScores?.execution_bias ?? 0.5, color: 'amber' },
                            { label: 'Innovation Drive', val: cognitiveScores?.innovation_drive ?? 0.5, color: 'purple' },
                        ].map(trait => (
                            <div key={trait.label}>
                                <div className="flex justify-between text-xs font-medium text-zinc-400 mb-2">
                                    <span>{trait.label}</span>
                                    <span className="text-white">{(trait.val * 100).toFixed(0)}%</span>
                                </div>
                                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${trait.val * 100}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className={`h-full bg-${trait.color}-500`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* 2. Automation Risk & Growth Velocity */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {/* Growth Velocity */}
                    <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-indigo-500/10 rounded-xl">
                                <Activity className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-zinc-400">Growth Velocity</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-white">{growthVelocity || 0}</span>
                                    <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full font-medium">+High</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-zinc-500 leading-relaxed">
                            Normalized Z-Score derived from Learning Rate weights (30%), Skill Adjacency (50%), and Market Acceleration (20%).
                        </p>
                    </div>

                    {/* Automation Risk */}
                    <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4 relative z-10">
                            <div className="p-3 bg-amber-500/10 rounded-xl">
                                <ShieldAlert className="w-6 h-6 text-amber-500" />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-zinc-400">Automation Exposure</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-white">{automationRiskPercentage || 0}%</span>
                                    <span className="text-xs text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full font-medium">Moderate Risk</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-zinc-500 leading-relaxed">
                            Calculated via AI skill-overlap density subtract normalized human cognitive complexity parameters.
                        </p>
                    </div>

                    {/* Latent Skills */}
                    <div className="md:col-span-2 bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm">
                        <h3 className="text-sm font-medium text-zinc-400 mb-4 flex items-center gap-2">
                            <Target className="w-4 h-4 text-emerald-400" />
                            AI Latent Skill Discovery
                            <span className="text-[10px] text-zinc-500 font-mono">(K-NN Engine)</span>
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {latentSkills?.map(l => (
                                <div key={l.skill} className="px-3 py-1.5 bg-zinc-800/50 border border-zinc-700/50 rounded-lg flex items-center gap-2 border-l-2 border-l-emerald-500">
                                    <span className="text-sm text-zinc-200">{l.skill}</span>
                                    <span className="text-xs text-emerald-400 font-medium">{(l.affinity * 100).toFixed(0)}% adjacent</span>
                                </div>
                            )) || <p className="text-sm text-zinc-500 italic">Upload a resume to discover latent skills.</p>}
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-zinc-100 font-medium flex items-center gap-2">
                        <Download className="w-4 h-4 text-indigo-400" />
                        System Payload Payload (JSON)
                    </h3>
                    <button
                        onClick={() => navigator.clipboard.writeText(JSON.stringify(dnaPayload, null, 2))}
                        className="text-xs font-medium px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded transition-colors"
                    >
                        Copy to Clipboard
                    </button>
                </div>
                <pre className="bg-zinc-950 p-6 rounded-lg overflow-x-auto text-xs text-zinc-400 font-mono border border-zinc-800/50 shadow-inner">
                    <code>{JSON.stringify(dnaPayload, null, 2)}</code>
                </pre>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={() => {
                        const blob = new Blob([JSON.stringify(dnaPayload, null, 2)], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `career-dna-v2-${new Date().getTime()}.json`;
                        a.click();
                        URL.revokeObjectURL(url);
                    }}
                    className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Download Compiled DNA
                </button>
            </div>
        </div>
    );
}
