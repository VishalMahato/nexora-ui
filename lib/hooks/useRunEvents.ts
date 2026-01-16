"use client";

import { useEffect } from "react";
import { useRunStore } from "@/lib/store/run";
import { api } from "@/lib/api/client";
import { RunStep, RunArtifact } from "@/lib/types/run";

export function useRunEvents(runId: string | null) {
    const addStep = useRunStore((state) => state.addStep);
    const updateStatus = useRunStore((state) => state.updateStatus);
    const addArtifact = useRunStore((state) => state.addArtifact);

    useEffect(() => {
        if (!runId) return;

        const eventSource = new EventSource(api.getEventsUrl(runId));

        eventSource.onopen = () => {
            console.log("SSE Connected for run:", runId);
        };

        eventSource.onmessage = async (event) => {
            try {
                const data = JSON.parse(event.data);

                // 1. Handle Step Updates (Timeline)
                if (data.type === "run_step") {
                    const steps = useRunStore.getState().steps;
                    // FIX: Find by ID (stable node name) not Label (which changes)
                    const existingStep = steps.find(s => s.id === data.step);

                    // Helper to map backend node names to friendly Agent names
                    const getAgentName = (node: string) => {
                        const map: Record<string, string> = {
                            "INPUT_NORMALIZE": "Intent Analysis",
                            "PRECHECK": "Safety Pre-check",
                            "WALLET_SNAPSHOT": "Wallet Inspector",
                            "PLAN_TX": "Planning Agent",
                            "BUILD_TXS": "Transaction Builder",
                            "SIMULATE_TXS": "Simulation Engine",
                            "POLICY_EVAL": "Policy Guardian",
                            "SECURITY_EVAL": "Security Auditor",
                            "JUDGE_AGENT": "Final Judge",
                            "REPAIR_ROUTER": "Recovery Manager",
                            "REPAIR_PLAN_TX": "Plan Refinement",
                            "CLARIFY": "Clarification Required",
                            "FINALIZE": "Finalizing Result"
                        };
                        return map[node] || node;
                    };

                    const label = data.summary || getAgentName(data.step);

                    if (existingStep) {
                        // Update existing step if status changed
                        if (existingStep.status !== (data.status === "DONE" ? "completed" : "current")) {
                            const updateStep = useRunStore.getState().updateStep;
                            updateStep(existingStep.id, {
                                status: data.status === "DONE" ? "completed" : "current"
                            });
                        }
                    } else {
                        // Add new step
                        const step: RunStep = {
                            id: data.step, // Use step name as ID for stability
                            label: label,
                            status: data.status === "DONE" ? "completed" : "current"
                        };
                        addStep(step);
                    }
                }

                // 2. Handle Status Updates (Triggers Artifact Fetch)
                if (data.type === "run_status") {
                    updateStatus(data.status); // e.g., AWAITING_APPROVAL

                    // If terminal/actionable status, fetch artifacts
                    if (["AWAITING_APPROVAL", "PAUSED", "COMPLETED", "FAILED"].includes(data.status)) {
                        const details = await api.getRunArtifacts(runId);

                        // FIX: Backend returns { run: { artifacts: ... } }
                        // We need to access details.run.artifacts, not details.artifacts
                        const artifacts = details.run?.artifacts || details.artifacts;

                        if (artifacts) {
                            processArtifacts(artifacts);

                            // Optional: Inject assistant message from artifacts if present
                            // This handles "Insufficient Balance" or "Clarification" text that comes from the run
                            if (artifacts.assistant_message) {
                                const addMessage = await import("@/lib/store/chat").then(m => m.useChatStore.getState().addMessage);
                                addMessage({
                                    id: Date.now().toString(),
                                    role: "assistant",
                                    content: artifacts.assistant_message,
                                    timestamp: Date.now()
                                });
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Error parsing SSE event:", err);
            }
        };

        eventSource.onerror = (err) => {
            console.error("SSE Error:", err);
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }, [runId, addStep, updateStatus, addArtifact]);

    // Helper to process backend artifacts into UI compatible shapes
    const processArtifacts = (artifacts: any) => {
        // 1. Consensus
        if (artifacts.consensus_summary) {
            addArtifact({
                id: "consensus",
                type: "consensus",
                status: "pending",
                data: {
                    plan_markdown: artifacts.consensus_summary,
                    specialized_agents: ["Planner", "RiskCheck"], // Mock if missing
                    confidence_score: 1.0
                }
            });
        }

        // 2. Tx Requests
        if (artifacts.tx_requests && artifacts.tx_requests.length > 0) {
            artifacts.tx_requests.forEach((tx: any, idx: number) => {
                addArtifact({
                    id: `tx-${idx}`,
                    type: "transaction_request",
                    status: "pending",
                    data: {
                        chain_id: tx.chainId,
                        contract_address: tx.to,
                        method: "call", // simplified
                        value: tx.valueWei,
                        args: {}
                    }
                });
            });
        }
        // 3. Needs Input (Low Balance or Clarification)
        if (artifacts.needs_input) {
            addArtifact({
                id: "input-req",
                type: "input_request",
                status: "pending",
                data: {
                    prompt: "Action Required",
                    insufficient_balance: artifacts.needs_input.data?.insufficient_balance || false
                }
            });
        }
    };
}
