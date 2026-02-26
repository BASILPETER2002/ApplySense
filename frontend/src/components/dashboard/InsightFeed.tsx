'use client';

import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, TrendingDown } from 'lucide-react';

const insights = [
    {
        type: 'opportunity',
        title: 'High demand for your skill set',
        description: 'React and Node.js roles increased by 23% this month',
        icon: TrendingUp,
        color: 'emerald'
    },
    {
        type: 'gap',
        title: 'Skill gap detected',
        description: 'TypeScript proficiency is below market average',
        icon: TrendingDown,
        color: 'amber'
    },
    {
        type: 'trend',
        title: 'Emerging technology',
        description: 'AI/ML skills are trending in your industry',
        icon: Lightbulb,
        color: 'indigo'
    }
];

export default function InsightFeed() {
    return (
        <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Live Insights
            </h3>

            <div className="space-y-3">
                {insights.map((insight, index) => {
                    const Icon = insight.icon;
                    const colorClasses = {
                        emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                        amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
                        indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
                    };

                    return (
                        <motion.div
                            key={insight.title}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

                            <div className="relative p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-xl hover:border-zinc-600 transition-all">
                                <div className="flex gap-3">
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg ${colorClasses[insight.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-white mb-1">
                                            {insight.title}
                                        </h4>
                                        <p className="text-xs text-zinc-400">
                                            {insight.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
