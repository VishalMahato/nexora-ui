import { create } from "zustand";
import { RunState, RunStep } from "@/lib/types/run";

export const useRunStore = create<RunState>((set) => ({
    activeRunId: null,
    status: "planning",
    steps: [],
    artifacts: [],

    setActiveRun: (id) => set({ activeRunId: id }),

    updateStatus: (status) => set({ status }),

    addStep: (step) =>
        set((state) => ({ steps: [...state.steps, step] })),

    updateStep: (id: string, updates: Partial<RunStep>) =>
        set((state) => ({
            steps: state.steps.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        })),

    addArtifact: (artifact) =>
        set((state) => ({ artifacts: [...state.artifacts, artifact] })),

    updateArtifact: (id, updates) =>
        set((state) => ({
            artifacts: state.artifacts.map((a) =>
                a.id === id ? { ...a, ...updates } : a
            ),
        })),
}));
