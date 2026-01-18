"use client";

import { useChatStore } from "@/lib/store/chat";
import { useRunStore } from "@/lib/store/run";
import { api } from "@/lib/api/client";
import { Message } from "@/lib/types/chat";
import { useAccount } from "wagmi";



export function useChat() {
    const addMessage = useChatStore((state) => state.addMessage);
    const setStatus = useChatStore((state) => state.setStatus);
    const conversationId = useChatStore((state) => state.conversationId);
    const setActiveRun = useRunStore((state) => state.setActiveRun);
    const { address, chainId } = useAccount();

    const sendMessage = async (text: string) => {
        // 1. Optimistic User Message
        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: text,
            timestamp: Date.now(),
        };
        addMessage(userMsg);
        setStatus("thinking");

        try {
            // 2. Call Backend (with defer_start)
            const response = await api.postChat({
                message: text,
                conversation_id: conversationId,
                chain_id: chainId || 1,
                // DEMO MODE OVERRIDE
                wallet_address: process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE === "true"
                    ? (process.env.NEXT_PUBLIC_DEMO_WALLET_ADDRESS || "0x0000000000000000000000000000000000000000")
                    : (address || "0x0000000000000000000000000000000000000000"),
                metadata: {
                    defer_start: true, // Optimization: Get ID immediately
                    history: useChatStore.getState().messages
                }
            });

            // 3. Add Assistant Response
            addMessage({
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: response.assistant_message,
                timestamp: Date.now(),
            });

            // 4. Handle Run Creation (ACTION mode)
            if (response.mode === "ACTION" && response.run_ref) {
                console.log("Run created (async):", response.run_ref.id);
                setActiveRun(response.run_ref.id);
                // Backend auto-starts background task, so we just listen to events
            }

        } catch (error) {
            console.error(error);
            addMessage({
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "Sorry, I encountered an error connecting to the brain.",
                timestamp: Date.now(),
            });
        } finally {
            setStatus("idle");
        }
    };

    return { sendMessage };
}
