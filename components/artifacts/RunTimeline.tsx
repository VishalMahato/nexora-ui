"use client";

import { useRunStore } from "@/lib/store/run";
import { cn } from "@/lib/utils/cn";
import { CheckCircle2, Circle, Loader2, XCircle } from "lucide-react";

export function RunTimeline() {
  const steps = useRunStore((state) => state.steps);

  if (steps.length === 0) return null;

  return (
    <div className="mb-6 relative">
      <div className="absolute left-2.5 top-2 bottom-2 w-px bg-white/10" />
      <div className="space-y-4">
        {steps.map((step) => (
          <div key={step.id} className="relative flex items-start gap-3">
            <div
              className={cn(
                "relative z-10 w-5 h-5 rounded-full flex items-center justify-center border bg-bg-core",
                step.status === "completed"
                  ? "border-action-success text-action-success"
                  : step.status === "current"
                  ? "border-primary-glow text-primary-glow"
                  : step.status === "failed"
                  ? "border-action-danger text-action-danger"
                  : "border-white/10 text-text-muted"
              )}
            >
              {step.status === "completed" && <CheckCircle2 className="w-3 h-3" />}
              {step.status === "current" && <Loader2 className="w-3 h-3 animate-spin" />}
              {step.status === "failed" && <XCircle className="w-3 h-3" />}
              {step.status === "pending" && <Circle className="w-2 h-2 fill-current" />}
            </div>
            <div className="flex-1 pt-0.5">
              <div
                className={cn(
                  "text-xs font-medium",
                  step.status === "current" ? "text-primary-text" : "text-text-secondary"
                )}
              >
                {step.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
