import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

interface SplitViewProps {
  children: ReactNode;
  inspector?: ReactNode; // Optional right panel
}

export function SplitView({ children, inspector }: SplitViewProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg-core text-text-primary font-sans">
      {/* Sidebar - Fixed Left */}
      <Sidebar />

      {/* Main Stage - Flexible Center */}
      <main className="flex-1 relative flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto scroll-smooth">
          {children}
        </div>
      </main>

      {/* Inspector - Optional Right Panel (Collapsible in future) */}
      {inspector && (
        <aside className="w-[350px] border-l border-white/10 bg-bg-surface-glass backdrop-blur-md hidden xl:block">
          {inspector}
        </aside>
      )}
    </div>
  );
}
