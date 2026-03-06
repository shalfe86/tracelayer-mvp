import { Bot, ChevronRight, Clock, FileText } from 'lucide-react';
import type { AIEvent } from '../constants/mockData';
import { CircularProgress } from './CircularProgress';

interface EventCardProps {
    event: AIEvent;
    onTraceClick: (event: AIEvent) => void;
}

export function EventCard({ event, onTraceClick }: EventCardProps) {
    const time = new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-card border border-border rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:border-primary/50 transition-colors group">
            {/* Bot Info */}
            <div className="flex bg-secondary/50 p-3 rounded-md">
                <Bot className="w-8 h-8 text-primary" />
            </div>

            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <h3 className="text-foreground font-semibold text-lg">{event.agentName}</h3>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full font-mono">
                        {event.id.split('-')[1]}
                    </span>
                </div>
                <p className="text-muted-foreground text-sm flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    {event.action}
                </p>
            </div>

            {/* Stats & Actions */}
            <div className="flex items-center w-full sm:w-auto justify-between sm:justify-end gap-6 border-t border-border sm:border-0 pt-4 sm:pt-0 mt-4 sm:mt-0">
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs text-muted-foreground">Confidence</p>
                        <p className="text-sm font-medium text-foreground text-right w-full">Score</p>
                    </div>
                    <CircularProgress percentage={event.confidenceScore} />
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-muted-foreground flex items-center gap-1.5 text-sm">
                        <Clock className="w-4 h-4" />
                        {time}
                    </div>

                    <button
                        onClick={() => onTraceClick(event)}
                        className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground hover:bg-primary/20 hover:text-primary transition-colors rounded-md text-sm font-medium group-hover:border-primary/30 border border-transparent"
                    >
                        Trace
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
