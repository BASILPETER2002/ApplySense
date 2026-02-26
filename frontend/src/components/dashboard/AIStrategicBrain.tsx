'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Bot, Send, ShieldAlert, Cpu, Sparkles, TrendingUp, TrendingDown, Target } from 'lucide-react';

interface ChatResponse {
    situation: string;
    dataInterpretation: string;
    strategy: string;
    riskProjection: string;
    disclaimer: string;
}

export default function AIStrategicBrain() {
    const {
        growthVelocity,
        automationRiskPercentage,
        cognitiveScores,
        latentSkills
    } = useAppStore();

    const [question, setQuestion] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<ChatResponse | null>(null);

    const handleAsk = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim()) return;

        setLoading(true);
        setResponse(null);

        const userDNA = {
            growthVelocity,
            automationRiskPercentage,
            cognitiveScores,
            latentSkills
        };

        try {
            const res = await fetch('http://localhost:5000/api/chat/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question,
                    userDNA,
                    targetRole: 'Software Engineer' // Mock target role for now
                })
            });

            const data = await res.json();
            setResponse(data);
        } catch (err) {
            console.error('Failed to ask AI Strategic Brain:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                            AI Strategic Brain
                            <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-medium text-indigo-400 uppercase tracking-wider">
                                Analyst Mode
                            </span>
                        </h3>
                        <p className="text-sm text-zinc-400">Ask structural career questions based on your Career DNA.</p>
                    </div>
                </div>

                <form onSubmit={handleAsk} className="relative mb-6">
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="e.g. Should I migrate from MERN to AI Systems Engineering?"
                        disabled={loading}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl pl-4 pr-12 py-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={loading || !question.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors disabled:opacity-50"
                    >
                        {loading ? <Bot className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </button>
                </form>

                <AnimatePresence mode="wait">
                    {response && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-4"
                        >
                            <div className="p-4 bg-zinc-950/40 rounded-xl border border-zinc-800 space-y-4">
                                {/* Situation */}
                                <div>
                                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1 flex items-center gap-1">
                                        <Target className="w-3 h-3" /> Situation Profile
                                    </h4>
                                    <p className="text-sm text-zinc-300">{response.situation}</p>
                                </div>

                                {/* Data Interpretation */}
                                <div className="pl-4 border-l-2 border-indigo-500/30">
                                    <h4 className="text-xs uppercase tracking-wider text-indigo-400 font-semibold mb-1 flex items-center gap-1">
                                        <TrendingUp className="w-3 h-3" /> Quantitative Interpretation
                                    </h4>
                                    <p className="text-sm text-zinc-300">{response.dataInterpretation}</p>
                                </div>

                                {/* Strategy */}
                                <div className="pl-4 border-l-2 border-emerald-500/30">
                                    <h4 className="text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> Strategic Recommendation
                                    </h4>
                                    <p className="text-sm text-zinc-300">{response.strategy}</p>
                                </div>

                                {/* Risk Projection */}
                                <div className="pl-4 border-l-2 border-amber-500/30">
                                    <h4 className="text-xs uppercase tracking-wider text-amber-500 font-semibold mb-1 flex items-center gap-1">
                                        <TrendingDown className="w-3 h-3" /> Automation Risk Projection
                                    </h4>
                                    <p className="text-sm text-zinc-300">{response.riskProjection}</p>
                                </div>
                            </div>

                            {/* Disclaimer */}
                            <div className="flex items-start gap-2 text-xs text-zinc-500 bg-zinc-900/30 p-3 rounded-lg border border-zinc-800/50">
                                <ShieldAlert className="w-4 h-4 text-zinc-600 shrink-0" />
                                <p>{response.disclaimer}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
