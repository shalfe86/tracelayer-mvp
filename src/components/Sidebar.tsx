import { Activity, Database, ShieldAlert, Settings, Hexagon } from 'lucide-react';
import Link from 'next/link';

export function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-20">
            <div className="flex items-center gap-3 p-6 border-b border-border">
                <div className="bg-primary/10 p-2 rounded-lg">
                    <Hexagon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-bold text-lg tracking-tight text-foreground">Trace<span className="text-primary">Layer</span></span>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <Link href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-md font-medium transition-colors">
                    <Activity className="w-5 h-5" />
                    Activity Feed
                </Link>
                <Link href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md font-medium transition-colors">
                    <Database className="w-5 h-5" />
                    Context Sources
                </Link>
                <Link href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md font-medium transition-colors">
                    <ShieldAlert className="w-5 h-5" />
                    Audit Logs
                </Link>
            </nav>

            <div className="p-4 border-t border-border">
                <Link href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md font-medium transition-colors">
                    <Settings className="w-5 h-5" />
                    Settings
                </Link>
            </div>
        </aside>
    );
}
