"use client";

import { ChatInput } from "@/components/chat/ChatInput";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { RunInspector } from "@/components/artifacts/RunInspector";
import { SplitView } from "@/components/layout/SplitView";
import { useRunStore } from "@/lib/store/run";
import { useRunEvents } from "@/lib/hooks/useRunEvents";

export default function Home() {
  const activeRunId = useRunStore((state) => state.activeRunId);
  useRunEvents(activeRunId);

  return (
    <SplitView
      inspector={<RunInspector />}
    >
      <div className="flex flex-col h-full">
        {/* Messages Area (Auto-scrolls) */}
        <ChatMessageList />
        
        {/* Input Area (Sticky) */}
        <ChatInput />
      </div>
    </SplitView>
  );
}
