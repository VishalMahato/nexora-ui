import { create } from "zustand";
import { ChatState, Message } from "@/lib/types/chat";

export const useChatStore = create<ChatState>((set) => ({
    messages: [],
    status: "idle",
    conversationId: typeof crypto !== 'undefined' ? crypto.randomUUID() : "demo-session",

    addMessage: (msg: Message) =>
        set((state) => ({ messages: [...state.messages, msg] })),

    setStatus: (status) => set({ status }),

    clearChat: () => set({ messages: [], status: "idle", conversationId: crypto.randomUUID() }),
}));
