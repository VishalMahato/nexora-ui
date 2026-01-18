"use client";

import { motion } from "framer-motion";

import { RunArtifact, TransactionData } from "@/lib/types/run";
import { ArrowRight, Wallet, Code, Loader2, Check } from "lucide-react";
import { useSendTransaction } from "wagmi";
import { api } from "@/lib/api/client";
import { useState } from "react";

interface TransactionRequestCardProps {
  artifact: RunArtifact;
  runId: string;
}



export function TransactionRequestCard({ artifact, runId }: TransactionRequestCardProps) {
  const data = artifact.data as TransactionData;
  const { sendTransactionAsync, isPending } = useSendTransaction();
  const [isSubmitted, setSubmitted] = useState(false);

  const handleExecute = async () => {
    try {
        // 1. Send Transaction (Wallet)
        const hash = await sendTransactionAsync({
            to: data.contract_address as `0x${string}`,
            value: data.value ? BigInt(data.value) : undefined,
            data: (data.data as `0x${string}`) || "0x",
            chainId: data.chain_id, // Wagmi handles switching, but this explicit param helps safely
        });

        // 2. Notify Backend
        await api.submitTx(runId, hash);
        setSubmitted(true);

    } catch (error) {
        console.error("Execution failed:", error);
        alert("Transaction failed to send.");
    }
  };

  if (isSubmitted) {
      return (
        <div className="glass-panel p-4 rounded-xl mb-4 border-l-2 border-l-action-success flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-action-success/20 flex items-center justify-center text-action-success">
                <Check className="w-4 h-4" />
            </div>
            <div>
                <div className="text-sm font-medium text-text-primary">Transaction Submitted</div>
                <div className="text-xs text-text-secondary">Waiting for confirmation...</div>
            </div>
        </div>
      );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-panel p-4 rounded-xl mb-4 border-l-2 border-l-action-warning"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Wallet className="w-4 h-4 text-action-warning" />
        <span className="text-sm font-semibold text-text-primary">Sign Transaction</span>
      </div>

      {/* Details */}
      <div className="space-y-3 mb-4">
        <div>
            <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Target Contract</div>
            <div className="text-xs font-mono text-text-secondary bg-black/20 p-2 rounded truncate">
                {data.contract_address}
            </div>
        </div>
        
        <div className="flex gap-4">
            <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Chain ID</div>
                <div className="text-xs text-text-primary">{data.chain_id}</div>
            </div>
             <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Value</div>
                <div className="text-xs text-text-primary">{data.value || "0 ETH"}</div>
            </div>
        </div>

        <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-text-muted mb-1">
                <Code className="w-3 h-3" /> Method
            </div>
            <div className="text-xs font-mono text-primary-text">
                {data.method}
            </div>
        </div>
      </div>

      {/* Action */}
      <button 
        onClick={handleExecute}
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary-glow hover:bg-primary-core transition-colors text-sm text-white font-medium shadow-lg shadow-primary-glow/20 group disabled:opacity-50 disabled:cursor-not-allowed"
      >
          {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Wait for Wallet...
              </>
          ) : (
              <>
                Sign & Execute
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </>
          )}
      </button>
    </motion.div>
  );
}
