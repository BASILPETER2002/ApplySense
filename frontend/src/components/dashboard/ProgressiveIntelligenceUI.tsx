'use client';

import { useAppStore } from '@/store/useAppStore';
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle2, Loader2, Sparkles, Brain, Target, Zap, RotateCcw } from 'lucide-react';

export default function ProgressiveIntelligenceUI() {
    const { user, processingStatus, processingProgress, resetStore } = useAppStore();
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const steps = [
        { icon: Brain, label: 'Extrapolating Skills', threshold: 25 },
        { icon: Sparkles, label: 'Generating Vector', threshold: 50 },
        { icon: Target, label: 'Market Clustering', threshold: 75 },
        { icon: Zap, label: 'Insight Complete', threshold: 100 }
    ];

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && user) await handleFileUpload(file);
    };

    const handleFileUpload = async (file: File) => {
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('userId', user!.id);

        try {
            await fetch('http://localhost:5000/api/resume/upload', {
                method: 'POST',
                body: formData
            });
        } catch (err) {
            console.error('Failed to trigger upload pipeline:', err);
        }
    };

    if (processingStatus === 'Idle') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative overflow-hidden group cursor-pointer transition-all duration-300 ${isDragging
                    ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]'
                    : 'border-zinc-800 hover:border-indigo-500/50'
                    }`}
            >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <input
                    type="file"
                    accept=".pdf,.docx"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file && user) handleFileUpload(file);
                    }}
                />

                <div className="relative p-12 border-2 border-dashed rounded-2xl bg-zinc-900/20 backdrop-blur-sm">
                    <div className="text-center space-y-6">
                        <motion.div
                            animate={isDragging ? { scale: 1.1, rotate: 180 } : { scale: 1, rotate: 0 }}
                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 flex items-center justify-center mx-auto group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-shadow"
                        >
                            <Upload className={`w-8 h-8 ${isDragging ? 'text-indigo-400' : 'text-zinc-400 group-hover:text-indigo-400'} transition-colors`} />
                        </motion.div>

                        <div>
                            <h3 className="text-xl font-semibold text-white mb-2">
                                {isDragging ? 'Drop to upload' : 'Start Intelligence Engine'}
                            </h3>
                            <p className="text-zinc-400 text-sm max-w-md mx-auto">
                                Drag and drop your resume or click to browse. We support PDF and DOCX (max 5MB)
                            </p>
                        </div>

                        <div className="flex items-center justify-center gap-4 text-xs text-zinc-500">
                            <div className="flex items-center gap-1">
                                <FileText className="w-4 h-4" />
                                PDF
                            </div>
                            <div className="w-1 h-1 rounded-full bg-zinc-700" />
                            <div className="flex items-center gap-1">
                                <FileText className="w-4 h-4" />
                                DOCX
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-8 border border-zinc-800 rounded-2xl bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 backdrop-blur-sm"
        >
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                        {processingProgress === 100 ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                            <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                        )}
                        Processing Pipeline
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{processingStatus}</p>
                </div>
                <div className="flex items-center gap-4">
                    {processingProgress === 100 && (
                        <button
                            onClick={resetStore}
                            className="text-xs font-medium px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded flex items-center gap-2 transition-colors border border-zinc-700 hover:border-zinc-600"
                        >
                            <RotateCcw className="w-3 h-3" />
                            New Resume
                        </button>
                    )}
                    <span className="text-2xl font-bold text-indigo-400">{processingProgress}%</span>
                </div>
            </div>

            {/* Progress bar */}
            <div className="relative mb-8">
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${processingProgress}%` }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 relative"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] animate-shimmer" />
                    </motion.div>
                </div>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {steps.map((step, index) => {
                    const isActive = processingProgress >= step.threshold;
                    const Icon = step.icon;

                    return (
                        <motion.div
                            key={step.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative"
                        >
                            <div className={`flex flex-col items-center text-center p-4 rounded-xl transition-all ${isActive ? 'bg-indigo-500/10 border border-indigo-500/30' : 'bg-zinc-800/30 border border-zinc-800'
                                }`}>
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${isActive ? 'bg-indigo-500/20' : 'bg-zinc-800'
                                    }`}>
                                    {isActive ? (
                                        processingProgress >= 100 ? (
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                        ) : (
                                            <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-zinc-600'}`} />
                                        )
                                    ) : (
                                        <Icon className="w-5 h-5 text-zinc-600" />
                                    )}
                                </div>
                                <span className={`text-xs font-medium ${isActive ? 'text-indigo-400' : 'text-zinc-500'
                                    }`}>
                                    {step.label}
                                </span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
