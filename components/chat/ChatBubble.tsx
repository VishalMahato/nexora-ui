"use client";

import { Message } from "@/lib/types/chat";
import { cn } from "@/lib/utils/cn";
import { Sparkles, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatBubbleProps {
  message: Message;
}

import { motion } from "framer-motion";

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex w-full mb-6",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn("flex max-w-[85%] gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
        {/* Avatar */}
        <div
          className={cn(
            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border",
            isUser
              ? "bg-primary-core/20 border-primary-core/30 text-primary-core"
              : "bg-surface-glass border-white/10 text-primary-glow"
          )}
        >
          {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        </div>

        {/* Bubble */}
        <div
          className={cn(
            "p-4 rounded-2xl text-sm leading-relaxed shadow-sm backdrop-blur-md",
            isUser
              ? "bg-primary-core/90 text-white rounded-br-none"
              : "glass-panel text-text-primary rounded-bl-none"
          )}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : (
             <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{message.content}</ReactMarkdown>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
