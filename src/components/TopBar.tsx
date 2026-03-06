import { Search, Link as LinkIcon } from 'lucide-react';

export function TopBar() {
    return (
        <header className="fixed top-0 left-64 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border z-10 flex items-center justify-between px-6">
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search Trace ID..."
                        className="w-full bg-input/50 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-md py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium text-sm rounded-md hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                    <LinkIcon className="w-4 h-4" />
                    Connect Source
                </button>
            </div>
        </header>
    );
}
