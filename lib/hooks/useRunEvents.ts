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
                    const existingStep = steps.find(s => s.label === (data.summary || data.step));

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
                            label: data.summary || data.step,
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

                        // Map artifacts from backend to frontend shape
                        // NOTE: This mapping depends on exact backend response shape.
                        // For MVP, we assume backend returns 'artifacts' object.
                        if (details.artifacts) {
                            processArtifacts(details.artifacts);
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
    };
}
