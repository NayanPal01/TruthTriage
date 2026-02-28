import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertCircle, FileText, Activity } from 'lucide-react';

const RightPanel = ({ isOpen, activeSources, confidence, riskLevel }) => {
    if (!isOpen) return null;

    const getRiskColor = (level) => {
        switch (level) {
            case 'High': return 'text-forensic-crimson border-forensic-crimson bg-forensic-crimson-dim neon-glow-crimson';
            case 'Medium': return 'text-amber-500 border-amber-500 bg-amber-500/10';
            case 'Low': return 'text-forensic-emerald border-forensic-emerald bg-forensic-emerald-dim neon-glow-emerald';
            default: return 'text-forensic-muted border-white/20 bg-forensic-surface/50';
        }
    };

    return (
        <div className="w-80 h-full border-l border-white/10 tech-panel overflow-y-auto flex flex-col p-4 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="terminal-text flex items-center gap-2">
                    <Activity className="w-4 h-4 text-forensic-violet" />
                    TELEMETRY_DATA
                </h2>
            </div>

            {/* Confidence & Risk */}
            <div className="space-y-4">
                <div className="p-4 bg-forensic-charcoal border border-forensic-violet/30 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-forensic-violet/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-center mb-2 relative z-10">
                        <span className="terminal-text text-[10px] text-forensic-violet">CONFIDENCE_MTX</span>
                        <span className="text-xl font-bold text-forensic-violet font-mono">{confidence}%</span>
                    </div>
                    <div className="h-2 w-full bg-forensic-black border border-white/10 relative z-10">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${confidence}%` }}
                            className="h-full bg-forensic-violet neon-glow-violet"
                        />
                    </div>
                </div>

                <div className={`p-4 border flex items-center gap-3 ${getRiskColor(riskLevel)}`}>
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <div>
                        <p className="terminal-text text-[10px] opacity-80 !text-inherit">RISK_ASSESSMENT</p>
                        <p className="font-mono font-bold uppercase tracking-widest text-sm">{riskLevel || "UNKNOWN"} RISK</p>
                    </div>
                </div>
            </div>

            {/* Sources */}
            <div className="flex-1">
                <h3 className="terminal-text mb-4 text-forensic-cyan mt-4">EXTRACTED_VECTORS</h3>
                <ul className="space-y-3">
                    <AnimatePresence>
                        {activeSources && activeSources.length > 0 ? activeSources.map((source, idx) => (
                            <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-3 bg-forensic-surface border border-white/10 hover:border-forensic-cyan transition-colors cursor-pointer group relative overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-forensic-cyan scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>

                                <div className="flex gap-2 items-start mb-1">
                                    <FileText className="w-4 h-4 text-forensic-cyan mt-0.5" />
                                    <span className="text-xs font-mono font-bold text-forensic-text group-hover:text-forensic-cyan transition-colors line-clamp-1 uppercase tracking-wider">
                                        {source.metadata?.source || "Unidentified_Node"}
                                    </span>
                                </div>
                                <div className="text-xs text-forensic-muted line-clamp-3 pl-6 font-sans mt-2">
                                    "{source.content}"
                                </div>
                                {source.metadata?.page && (
                                    <div className="mt-3 pl-6 flex justify-between items-center">
                                        <span className="text-[10px] px-2 py-0.5 border border-forensic-cyan/30 text-forensic-cyan font-mono bg-forensic-cyan/10 uppercase">
                                            INDEX: {source.metadata.page}
                                        </span>
                                        <span className="text-[10px] text-forensic-muted font-mono">VERIFIED</span>
                                    </div>
                                )}
                            </motion.li>
                        )) : (
                            <div className="text-xs font-mono text-forensic-muted italic p-4 text-center border border-dashed border-white/10 bg-forensic-surface/30 uppercase tracking-widest">
                                0 Nodes Connected
                            </div>
                        )}
                    </AnimatePresence>
                </ul>
            </div>
        </div>
    );
};

export default RightPanel;
