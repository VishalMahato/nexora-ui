"use client";

import { AlertTriangle } from "lucide-react";
import { RunArtifact } from "@/lib/types/run";

interface BalanceAlertProps {
    artifact: RunArtifact;
}

export function BalanceAlert({ artifact }: BalanceAlertProps) {
  return (
    <div className="glass-panel p-4 rounded-xl border border-action-warning/30 bg-action-warning/5 flex items-start gap-4 mb-4">
      <div className="p-2 rounded-full bg-action-warning/10 text-action-warning">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-action-warning mb-1">
          Insufficient Balance
        </h3>
        <p className="text-xs text-text-secondary leading-relaxed">
          The simulation indicates you don&apos;t have enough funds for this transaction. 
          Please top up your wallet to proceed.
        </p>
      </div>
    </div>
  );
}
