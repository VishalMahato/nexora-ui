"use client";

import { ConsensusData, RunArtifact } from "@/lib/types/run";
import { Brain, Check, ShieldCheck, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { api } from "@/lib/api/client";

interface ConsensusCardProps {
  artifact: RunArtifact;
  runId: string;
}

import { motion } from "framer-motion";

export function ConsensusCard({ artifact, runId }: ConsensusCardProps) {
  const data = artifact.data as ConsensusData;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-panel p-4 rounded-xl mb-4 border-l-2 border-l-primary-glow"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-4 h-4 text-primary-glow" />
        <span className="text-sm font-semibold text-text-primary">Consensus Plan</span>
        <div className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded bg-primary-glow/10 border border-primary-glow/20">
            <ShieldCheck className="w-3 h-3 text-action-success" />
            <span className="text-[10px] text-primary-text font-mono">
                {(data.confidence_score * 100).toFixed(0)}% Safe
            </span>
        </div>
      </div>

      {/* Agents */}
      <div className="flex flex-wrap gap-2 mb-4">
        {data.specialized_agents.map((agent) => (
            <span key={agent} className="text-[10px] px-2 py-1 rounded bg-white/5 text-text-secondary border border-white/5">
                {agent}
            </span>
        ))}
      </div>

      {/* Plan Content */}
      <div className="prose prose-invert prose-xs max-w-none bg-black/20 p-3 rounded-lg mb-4">
        <ReactMarkdown>{data.plan_markdown}</ReactMarkdown>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
            onClick={() => {
                /* TODO: Reject Logic */
                alert("Rejection not implemented yet");
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs text-text-secondary"
        >
            <X className="w-3 h-3" />
            Reject
        </button>
        <button
            onClick={async () => {
                try {
                    await api.approveRun(runId);
                } catch (e) {
                   console.error(e);
                   alert("Failed to approve");
                }
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary-glow hover:bg-primary-core transition-colors text-xs text-white font-medium shadow-lg shadow-primary-glow/20"
        >
            <Check className="w-3 h-3" />
            Approve Plan
        </button>
      </div>
    </motion.div>
  );
}
