export type MessageRole = "user" | "assistant" | "system";

export interface Message {
    id: string;
    role: MessageRole;
    content: string; // Markdown supported
    timestamp: number;

    // Optional meta for Assistant
    isThinking?: boolean;
    runId?: string; // If this message triggered a run
}

export interface ChatState {
    messages: Message[];
    status: "idle" | "thinking" | "streaming";
    conversationId: string;

    // Actions
    addMessage: (msg: Message) => void;
    setStatus: (status: ChatState["status"]) => void;
    clearChat: () => void;
}
