# Debugging Strategy: Fix "SSE URL [object Object]" Error

**The Issue**:
Your EventSource URL is `http://localhost:8000/v1/runs/[object%20Object]/events`.
This means the `runId` passed to `useRunEvents(runId)` is an **Object**, not a **String**.

**The Likely Culprit**: Incorrect Zustand Store Usage
In Zustand, if you call the hook without a selector, it returns the *entire state object*.

**Incorrect Code (Causes the Bug)**:
```typescript
// ❌ FAILS: 'activeRunId' becomes the entire store object { activeRunId: "...", ... }
const activeRunId = useRunStore(); 
useRunEvents(activeRunId); // Passes object to hook -> [object Object] in URL
```

**Correct Code (Fixes the Bug)**:
```typescript
// ✅ WORKS: Selects only the string property
const activeRunId = useRunStore((state) => state.activeRunId);
useRunEvents(activeRunId);
```

**Action Plan for You**:
1.  **Search** your codebase for `useRunStore()`.
2.  **Verify** every usage includes a selector function: `useRunStore(s => s.activeRunId)`.
3.  **Check** where `useRunEvents` is called. Ensure the argument passed to it is strictly a string (or null).

**Console Debugging**:
Add this inside `useRunEvents.ts` before the `useEffect` to confirm:
```typescript
console.log("RunID Type:", typeof runId, "Value:", runId);
if (typeof runId === "object") {
  console.error("❌ CRITICAL: runId is an object! Check your useRunStore selector.");
}
```
