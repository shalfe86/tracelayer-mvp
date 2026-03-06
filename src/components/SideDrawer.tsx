import { motion, AnimatePresence } from 'framer-motion';
import { X, Network, FileCode2, CheckCircle2 } from 'lucide-react';
import type { AIEvent } from '../constants/mockData';

interface SideDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    event: AIEvent | null;
}

export function SideDrawer({ isOpen, onClose, event }: SideDrawerProps) {
    return (
        <AnimatePresence>
            {isOpen && event && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] bg-card border-l border-border z-50 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <div>
                                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                                    <Network className="w-5 h-5 text-primary" />
                                    Execution Trace
                                </h2>
                                <p className="text-sm text-muted-foreground mt-1">Trace ID: {event.id}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors rounded-md"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="overflow-y-auto flex-1 p-6 space-y-8">
                            {/* Reasoning Chain */}
                            <section>
                                <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase mb-4">Reasoning Chain</h3>
                                <div className="relative border-l-2 border-border ml-3 space-y-6">
                                    {event.reasoningChain.map((step, index) => (
                                        <div key={index} className="relative pl-6">
                                            <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-card border-2 border-primary"></span>
                                            <p className="text-sm text-foreground/90">{step}</p>
                                        </div>
                                    ))}
                                    {/* Final success indicator */}
                                    <div className="relative pl-6">
                                        <span className="absolute -left-[9px] top-0 w-4 h-4 bg-background"></span>
                                        <CheckCircle2 className="absolute -left-[10px] top-0 w-5 h-5 text-primary bg-card rounded-full" />
                                        <p className="text-sm font-medium text-primary">Action Completed</p>
                                    </div>
                                </div>
                            </section>

                            {/* Source Reference */}
                            <section className="bg-secondary/30 rounded-lg p-4 border border-border">
                                <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase mb-3 text-center">Source Reference</h3>
                                <div className="flex items-center gap-3 bg-background p-3 rounded-md border border-border/50">
                                    <FileCode2 className="w-5 h-5 text-primary" />
                                    <span className="font-mono text-sm text-foreground select-all">{event.sourceReference}</span>
                                </div>
                            </section>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
