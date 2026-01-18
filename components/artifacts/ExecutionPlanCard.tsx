"use client";

import { motion } from "framer-motion";
import { ExecutionPlanData } from "@/lib/types/run";
import { 
    ShieldCheck, 
    ShieldAlert, 
    ArrowRight, 
    Layers, 
    CheckCircle2, 
    Loader2, 
    Fuel 
} from "lucide-react";
import { useState } from "react";
import { useSendTransaction } from "wagmi";
import { api } from "@/lib/api/client";

interface ExecutionPlanCardProps {
    data: ExecutionPlanData;
    runId: string;
}

export function ExecutionPlanCard({ data, runId }: ExecutionPlanCardProps) {
    const { sendTransactionAsync } = useSendTransaction();
    const [currentStep, setCurrentStep] = useState(0);
    const [isExecuting, setExecuting] = useState(false);
    const [isComplete, setComplete] = useState(false);

    const totalSteps = data.transactions.length;
    const activeTx = data.transactions[currentStep];

    const executeStep = async () => {
        if (!activeTx) return;
        setExecuting(true);
        try {
            const hash = await sendTransactionAsync({
                to: activeTx.contract_address as `0x${string}`,
                value: activeTx.value ? BigInt(activeTx.value) : undefined,
                data: (activeTx.data as `0x${string}`) || "0x",
                chainId: activeTx.chain_id,
            });

            await api.submitTx(runId, hash);

            // Move to next step or finish
            if (currentStep < totalSteps - 1) {
                setCurrentStep(prev => prev + 1);
            } else {
                setComplete(true);
            }
        } catch (err) {
            console.error(err);
            alert("Transaction failed");
        } finally {
            setExecuting(false);
        }
    };

    if (isComplete) {
        return (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-6 rounded-xl border-l-4 border-l-action-success flex flex-col items-center justify-center gap-4"
            >
                <div className="h-16 w-16 rounded-full bg-action-success/20 flex items-center justify-center text-action-success">
                    <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-bold text-text-primary">Execution Complete</h3>
                    <p className="text-sm text-text-secondary">All transactions submitted successfully.</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-xl overflow-hidden border border-white/5"
        >
            {/* 1. Header: Quote Preview */}
            {data.quote && (
                <div className="p-5 border-b border-white/5 bg-gradient-to-r from-primary-core/10 to-transparent">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs uppercase tracking-wider text-text-muted font-bold">Swap Preview</span>
                        {data.gas_estimate && (
                            <div className="flex items-center gap-1 text-xs text-text-secondary">
                                <Fuel className="w-3 h-3" />
                                <span>Est. Gas: {data.gas_estimate}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <div className="text-center">
                            <div className="text-xl font-bold text-text-primary">
                                {Number(data.quote.amountIn) / 10**6} {/* Hack: assuming USDC */}
                            </div>
                            <div className="text-xs text-text-secondary">USDC</div>
                        </div>
                        <ArrowRight className="text-text-muted w-5 h-5" />
                        <div className="text-center">
                            <div className="text-xl font-bold text-primary-glow">
                                {(Number(data.quote.minOut) / 10**18).toFixed(4)} {/* Hack: assuming WETH */}
                            </div>
                            <div className="text-xs text-text-secondary">WETH (Min)</div>
                        </div>
                    </div>
                </div>
            )}

            {/* 2. Safety Shield */}
            <div className="p-4 bg-black/20">
                <div className="flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-action-success" />
                    <span className="text-sm font-semibold text-text-primary">Safety Verified</span>
                </div>
                <div className="space-y-2">
                    {data.checks.map(check => (
                        <div key={check.id} className="flex items-start gap-2 text-xs">
                            <div className={`mt-0.5 w-1.5 h-1.5 rounded-full ${check.status === "PASS" ? "bg-action-success" : "bg-action-error"}`} />
                            <span className="text-text-secondary flex-1">{check.title}</span>
                            {check.status === "PASS" && <span className="text-action-success/70">Verified</span>}
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Execution Stepper */}
            <div className="p-5">
                <div className="text-xs uppercase tracking-wider text-text-muted mb-4 font-bold">
                    Execution Plan ({currentStep + 1}/{totalSteps})
                </div>
                
                <div className="space-y-4 relative">
                    {/* Connecting Line */}
                    <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-white/10 -z-10" />

                    {data.transactions.map((tx, idx) => {
                        const isDone = idx < currentStep;
                        const isCurrent = idx === currentStep;
                        const isPending = idx > currentStep;

                        return (
                            <div key={idx} className={`flex items-center gap-4 ${isPending ? "opacity-40" : "opacity-100"}`}>
                                <div className={`
                                    w-6 h-6 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all z-10
                                    ${isDone ? "bg-action-success border-action-success text-black" : 
                                      isCurrent ? "bg-primary-glow border-primary-glow text-white shadow-[0_0_10px_rgba(var(--primary-glow),0.5)]" : 
                                      "bg-background border-white/20 text-text-muted"}
                                `}>
                                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                                </div>
                                <div className="flex-1 p-3 rounded-lg border border-white/5 bg-white/5">
                                    <div className="text-xs font-mono text-text-secondary mb-1">
                                        {tx.chain_id === 1 ? "Ethereum Mainnet" : "Chain " + tx.chain_id}
                                    </div>
                                    <div className="text-sm text-text-primary font-medium truncate w-48">
                                        {idx === 0 && data.quote ? "Approve Token" : "Execute Swap"}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6">
                    <button 
                        onClick={executeStep}
                        disabled={isExecuting}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary-glow hover:bg-primary-core transition-colors text-white font-medium shadow-lg hover:shadow-primary-glow/30"
                    >
                        {isExecuting ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Please Sign in Wallet...
                            </>
                        ) : (
                            <>
                                Sign Step {currentStep + 1}
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                    <p className="text-center text-[10px] text-text-muted mt-2">
                        Requires signature from connected wallet
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
