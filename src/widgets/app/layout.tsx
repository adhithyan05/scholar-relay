'use client';

import { WidgetLayout } from '@nitrostack/widgets';
import { LayoutDashboard, Search, FileText, Target, GitCompare, Bookmark, Settings, Layers } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import './globals.css';

const SidebarItem = ({ icon: Icon, label, path }: any) => {
  const router = useRouter();
  const pathname = usePathname();
  const active = pathname === path;

  return (
    <div 
      onClick={() => router.push(path)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
      ${active ? 'bg-accent/10 text-accent font-medium' : 'text-muted hover:bg-surface-hover hover:text-text'}`}
    >
      <Icon size={20} className={active ? 'text-accent' : ''} />
      <span className="text-[15px]">{label}</span>
    </div>
  );
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-text antialiased m-0 p-0 h-screen overflow-hidden flex">
        
        {/* Global Sidebar */}
        <aside className="w-[280px] flex-shrink-0 border-r border-border bg-surface/50 backdrop-blur-xl flex flex-col h-full z-50">
          <div className="p-6 flex items-center gap-3 border-b border-border/50">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center shadow-lg shadow-accent/20">
              <Layers size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Scholar Relay</span>
          </div>
          
          <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2 scrollbar-hide">
            <div className="text-xs font-semibold text-muted/60 uppercase tracking-wider mb-2 px-4">Menu</div>
            <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/" />
            <SidebarItem icon={Search} label="Search" path="/paper-grid" />
            <SidebarItem icon={FileText} label="Literature Reviews" path="/literature-review" />
            <SidebarItem icon={Target} label="Research Gaps" path="/research-gap" />
            <SidebarItem icon={GitCompare} label="Compare Papers" path="/paper-comparison" />
            <SidebarItem icon={Bookmark} label="Workspace" path="/workspace" />
          </div>

          <div className="p-4 border-t border-border/50">
            <SidebarItem icon={Settings} label="Settings" path="#" />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-hidden bg-background">
          <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
          <div className="h-full overflow-y-auto relative z-10 p-8 scrollbar-hide">
            <WidgetLayout>{children}</WidgetLayout>
          </div>
        </main>

      </body>
    </html>
  );
}
