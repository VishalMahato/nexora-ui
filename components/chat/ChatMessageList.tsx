"use client";

import { useChatStore } from "@/lib/store/chat";
import { ChatBubble } from "./ChatBubble";
import { ThinkingIndicator } from "./ThinkingIndicator";
import { useEffect, useRef } from "react";

export function ChatMessageList() {
  const messages = useChatStore((state) => state.messages);
  const status = useChatStore((state) => state.status);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-0 animate-in fade-in duration-500 delay-150 fill-mode-forwards opacity-100">
         <div className="mb-4 p-4 rounded-full bg-primary-glow/10 border border-primary-glow/20 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-primary-glow blur-md" />
         </div>
         <h3 className="text-2xl font-bold text-text-primary mb-2">
           Nexora Copilot
         </h3>
         <p className="text-text-secondary max-w-md">
           Describe your intent (e.g., &quot;Swap 1 USDC to WETH&quot;) and I will create a safe execution plan for you.
         </p>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-3xl mx-auto p-4 pb-0">
      {messages.map((msg) => (
        <ChatBubble key={msg.id} message={msg} />
      ))}
      {status === "thinking" && <ThinkingIndicator />}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
