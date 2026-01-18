export type RunStatus = "planning" | "consensus" | "executing" | "completed" | "failed" | "waiting_user";

export interface RunStep {
    id: string;
    label: string;
    status: "pending" | "current" | "completed" | "failed";
    timestamp?: number;
}

export interface ConsensusData {
    plan_markdown: string;
    specialized_agents: string[]; // e.g. ["SwapAgent", "SafetyAgent"]
    confidence_score: number; // 0.0 to 1.0
}

export interface TransactionData {
    chain_id: number;
    contract_address: string;
    method: string;
    args: Record<string, any>;
    value?: string; // ETH value
    data?: string; // Raw calldata (hex)
}

export interface QuoteData {
    amountIn: string;
    amountsOut: string[];
    minOut: string;
    path: string[];
    routerKey: string;
    slippageBps: number;
}

export interface PolicyCheck {
    id: string;
    status: "PASS" | "FAIL";
    title: string;
    reason: string;
}

export interface ExecutionPlanData {
    transactions: TransactionData[];
    quote?: QuoteData;
    checks: PolicyCheck[];
    simulation_success: boolean;
    gas_estimate?: string;
}

export interface RunArtifact {
    id: string;
    type: "consensus" | "transaction_request" | "input_request" | "execution_plan";
    data: ConsensusData | TransactionData | ExecutionPlanData | { prompt: string; insufficient_balance?: boolean };
    status: "pending" | "approved" | "rejected" | "executed";
}

export interface RunState {
    activeRunId: string | null;
    status: RunStatus;
    steps: RunStep[];
    artifacts: RunArtifact[];

    // Actions
    setActiveRun: (id: string) => void;
    updateStatus: (status: RunStatus) => void;
    addStep: (step: RunStep) => void;
    updateStep: (id: string, updates: Partial<RunStep>) => void;
    addArtifact: (artifact: RunArtifact) => void;
    updateArtifact: (id: string, updates: Partial<RunArtifact>) => void;
}
