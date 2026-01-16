import { MessageSquare, Settings, Wallet } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export function Sidebar() {
  return (
    <aside className="w-[260px] flex flex-col border-r border-white/10 bg-bg-surface-glass backdrop-blur-md">
      {/* Header / Logo */}
      <div className="p-6">
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary-glow to-primary-core bg-clip-text text-transparent tracking-tight">
          NEXORA
        </h1>
        <p className="text-xs text-text-secondary mt-1 tracking-widest uppercase">
          Intent Copilot
        </p>
      </div>

      {/* Navigation / History */}
      <div className="flex-1 px-4 py-2 overflow-y-auto">
        <div className="text-xs font-medium text-text-muted mb-3 uppercase tracking-wider">
          Recent Chats
        </div>
        {/* Placeholder History Items */}
        <nav className="space-y-1">
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-white/5 hover:text-primary-text transition-colors flex items-center gap-2 group">
             <MessageSquare className="w-4 h-4 text-text-muted group-hover:text-primary-glow" />
             <span className="truncate">Swap USDC to ETH</span>
          </button>
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-white/5 hover:text-primary-text transition-colors flex items-center gap-2 group">
             <MessageSquare className="w-4 h-4 text-text-muted group-hover:text-primary-glow" />
             <span className="truncate">Check Portfolio</span>
          </button>
        </nav>
      </div>

      {/* Footer / User */}
      <div className="p-4 border-t border-white/10">
        <div className="w-full">
            <ConnectButton showBalance={false} accountStatus="full" chainStatus="icon" />
        </div>
      </div>
    </aside>
  );
}
