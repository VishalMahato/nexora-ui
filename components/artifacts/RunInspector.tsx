"use client";

import { useRunStore } from "@/lib/store/run";
import { ConsensusCard } from "@/components/artifacts/ConsensusCard";
import { RunTimeline } from "@/components/artifacts/RunTimeline";
import { TransactionRequestCard } from "@/components/artifacts/TransactionRequestCard";
import { Loader2 } from "lucide-react";

export function RunInspector() {
  const activeRunId = useRunStore((state) => state.activeRunId);
  const artifacts = useRunStore((state) => state.artifacts);

  if (!activeRunId) {
    return (
      <div className="p-6 h-full flex flex-col">
          <h2 className="text-sm font-semibold text-text-primary mb-4 uppercase tracking-wider opacity-70">
            Active Run
          </h2>
          <div className="flex-1 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-text-muted text-sm px-8 text-center">
            Run Artifacts will appear here when you start a task.
          </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-bg-surface-glass/30">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
         <h2 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
            Active Run
         </h2>
         <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-primary-glow/10 border border-primary-glow/20">
            <Loader2 className="w-3 h-3 text-primary-glow animate-spin" />
            <span className="text-[10px] font-medium text-primary-text">Processing</span>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {/* Step Progress */}
        <RunTimeline />
        
        {/* Artifact Stack */}
        <div className="mt-8 space-y-6">
           {artifacts.length > 0 && (
               <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
                   Artifacts
               </div>
           )}
           
           {artifacts.map((artifact) => {
               if (artifact.type === "consensus") {
                   return <ConsensusCard key={artifact.id} artifact={artifact} runId={activeRunId} />;
               }
               if (artifact.type === "transaction_request") {
                   return <TransactionRequestCard key={artifact.id} artifact={artifact} runId={activeRunId} />;
               }
               return null;
           })}
        </div>
      </div>
    </div>
  );
}
