const BASE_URL = "http://localhost:8000/v1";

import { Message } from "@/lib/types/chat";

export interface ChatRequest {
    message: string;
    conversation_id: string;
    wallet_address?: string;
    chain_id?: number;
    metadata?: {
        history?: Message[];
        [key: string]: any;
    };
}

export interface ChatResponse {
    mode: "GENERAL" | "QUERY" | "CLARIFY" | "ACTION";
    assistant_message: string;
    run_ref?: {
        id: string;
        status: string;
        fetch_url?: string;
    };
    next_ui?: string; // e.g. "SHOW_APPROVAL_SCREEN"
    questions?: string[];
}

// Helper for logging
async function fetchWithLog(url: string, options?: RequestInit) {
    console.group(`🌐 API Request: ${options?.method || 'GET'} ${url}`);
    if (options?.body) {
        try {
            console.log("Payload:", JSON.parse(options.body as string));
        } catch {
            console.log("Payload:", options.body);
        }
    }

    try {
        const res = await fetch(url, options);
        console.log(`Status: ${res.status}`);

        // Clone response to log body without consuming it
        const clone = res.clone();
        try {
            const data = await clone.json();
            console.log("Response:", data);
        } catch {
            const text = await clone.text();
            console.log("Response (Text):", text);
        }
        console.groupEnd();

        return res;
    } catch (e) {
        console.error("API Error:", e);
        console.groupEnd();
        throw e;
    }
}

export const api = {
    async postChat(data: ChatRequest): Promise<ChatResponse> {
        const res = await fetchWithLog(`${BASE_URL}/chat/route`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Chat request failed");
        return res.json();
    },

    getEventsUrl(runId: string) {
        return `${BASE_URL}/runs/${runId}/events`;
    },

    async approveRun(runId: string, reviewer: string = "user") {
        const res = await fetchWithLog(`${BASE_URL}/runs/${runId}/approve`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reviewer }),
        });
        if (!res.ok) throw new Error("Approval failed");
        return res.json();
    },

    async getRunArtifacts(runId: string) {
        const res = await fetchWithLog(`${BASE_URL}/runs/${runId}?includeArtifacts=true`);
        if (!res.ok) throw new Error("Fetch artifacts failed");
        return res.json();
    },

    async startRun(runId: string) {
        const res = await fetchWithLog(`${BASE_URL}/runs/${runId}/start`, {
            method: "POST",
        });
        if (!res.ok) throw new Error("Start run failed");
        return res.json();
    },

    async executeRun(runId: string) {
        const res = await fetchWithLog(`${BASE_URL}/runs/${runId}/execute`, {
            method: "POST",
        });
        if (!res.ok) throw new Error("Execution failed");
        return res.json();
    },

    async submitTx(runId: string, txHash: string) {
        const res = await fetchWithLog(`${BASE_URL}/runs/${runId}/tx_submitted`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ txHash, submittedBy: "miniapp" }),
        });
        if (!res.ok) throw new Error("Submission failed");
        return res.json();
    }
};
