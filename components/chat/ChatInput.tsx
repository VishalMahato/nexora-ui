"use client";

import { useChat } from "@/lib/hooks/useChat";
import { useChatStore } from "@/lib/store/chat";
import { ArrowUp } from "lucide-react";
import { useState, KeyboardEvent } from "react";

export function ChatInput() {
  const [input, setInput] = useState("");
  const { sendMessage } = useChat();

  const handleSubmit = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto w-full sticky bottom-0 bg-gradient-to-t from-bg-core via-bg-core to-transparent pt-10">
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/5 rounded-3xl w-full flex items-end p-2 transition-all focus-within:border-primary-glow/50 focus-within:shadow-[0_0_20px_rgba(99,102,241,0.2)]">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your intent..."
          rows={1}
          className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-text-primary px-4 py-3 min-h-[52px] max-h-32 resize-none placeholder:text-text-muted/50 scrollbar-hide"
          style={{ height: "auto" }} // Simplification, would use textarea-autosize
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || status === "thinking"}
          className="p-2 rounded-full bg-primary-glow text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-core transition-colors mb-1 mr-1"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
      <div className="text-center text-[10px] text-text-muted mt-2">
        Nexora can make mistakes. Review transactions carefully.
      </div>
    </div>
  );
}
