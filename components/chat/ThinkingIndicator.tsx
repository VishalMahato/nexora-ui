"use client";

import { Sparkles } from "lucide-react";

export function ThinkingIndicator() {
  return (
    <div className="flex items-start gap-4 p-4 max-w-[80%] animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="h-8 w-8 rounded-full bg-primary-glow/10 flex items-center justify-center shrink-0 border border-primary-glow/20">
        <Sparkles className="h-4 w-4 text-primary-glow animate-pulse" />
      </div>
      <div className="bg-bg-surface-glass border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5 h-6">
          <span className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-bounce [animation-delay:-0.32s]" />
          <span className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-bounce [animation-delay:-0.16s]" />
          <span className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
}
