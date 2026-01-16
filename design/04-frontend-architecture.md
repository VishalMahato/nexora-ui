# 04 Frontend Architecture

## 1. High-Level Stack (The "Speed & Shine" Stack)

Selected for hackathon velocity, visual impact, and type safety.

*   **Framework**: **Next.js 14 (App Router)** - Standards, routing, and Vercel deployment.
*   **Styling**: **Tailwind CSS** - Rapid "Glassmorphism" implementation.
*   **Animation**: **Framer Motion** - Essential for "wow" factor entry/exit animations.
*   **State Management**: **Zustand** - Minimal boilerplate store for global chat/run state.
*   **Web3**: **RainbowKit + Wagmi + Viem** - Drop-in wallet connection and type-safe contract interactions.
*   **Icons**: **Lucide React** - Matching the "Deep Space" aesthetic.

### Why Next.js? (Alternatives Considered)

| Option | Verdict | Reason |
| :--- | :--- | :--- |
| **Streamlit** | ❌ Rejected | **Limited UI Control**: Impossible to implement custom "Glassmorphism" CSS, advanced animations (Framer Motion), or pixel-perfect mobile layouts needed for the "Wow" factor. |
| **React (Vite)** | ❌ Rejected | **Manual Setup**: Requires manual configuration for Routing (`react-router`), SEO/Meta tags, and SSR. Next.js provides these out-of-the-box (Zero-config routing). |
| **Create React App** | ❌ Rejected | **Deprecated**: No longer recommended by the React team. Slower bundler (Webpack) compared to Next.js/derived tooling. |
| **Next.js** | ✅ Selected | **The "standard" for Web3**: Fast initial load (Server Components), built-in API proxying (useful for CORS), and easiest integration with libraries like RainbowKit. |

## 2. Directory Structure (App Router)

```text
/app
  /layout.tsx       -> Global providers (Web3, Toast)
  /page.tsx         -> Main Chat Interface
  /globals.css      -> Tailwind imports + Custom Glass classes
/components
  /ui               -> Generic atoms (Button, Card, Input)
  /chat             -> ChatBubble, ChatInput, MessageList
  /artifacts        -> RunCard, Timeline, Consensus, TxRequest
  /layout           -> SplitView, Sidebar, Header
/lib
  /hooks            -> useChatRoute, useRunEvents
  /store            -> useChatStore (Zustand)
  /api              -> fetchers for /chat/route, /runs
  /types            -> TypeScript definitions for API responses
  /utils            -> cn(), formatters
/config
  /theme.ts         -> Design tokens references
  /wagmi.ts         -> Wallet configuration
```

## 3. State Management (Zustand)

We will use a single store `useChatStore` to manage the conversation state to avoid prop drilling.

### Store Interface
```typescript
interface ChatState {
  // Chat
  messages: Message[];         // User + Assistant messages
  status: 'idle' | 'thinking';
  
  // Active Run
  activeRunId: string | null;
  runStatus: RunStatus | null; // READY, NEEDS_INPUT, etc.
  runArtifacts: Artifacts | null;
  
  // Actions
  addMessage: (msg: Message) => void;
  setRun: (runId: string) => void;
  updateArtifacts: (artifacts: Partial<Artifacts>) => void;
}
```

## 4. Component Hierarchy & Data Flow

### 1) `AppLayout` (Shell)
*   **Responsibility**: Holds the Sidebar (History) and ConnectButton.
*   **Visuals**: Deep space background (`bg-core`).

### 2) `ChatInterface` (Main Stage)
*   **Responsibility**: Renders the stream of messages.
*   **Data**: Subscribes to `store.messages`.
*   **Interaction**: Auto-scrolls to bottom on new message.

### 3) `InputArea` (Fixed Bottom)
*   **Responsibility**: Captures user intent.
*   **Action**: Calls `api.postChatRoute(text)`.
    *   On Success (QUERY): `store.addMessage(response)`.
    *   On Success (ACTION): `store.setRun(response.run_id)`.

### 4) `RunInspector` (Right Panel / Embed)
*   **Responsibility**: The "Live Window" into the agent's brain.
*   **Data**: Subscribes to `activeRunId`.
*   **Effect**:
    *   Mounts `useRunEvents(runId)` hook.
    *   Listens for SSE `run_step` -> updates `store.runArtifacts.timeline`.
    *   Listens for SSE `run_status` -> updates `store.runStatus`.

## 5. Key Integration Points

### A. The SSE Hook (`useRunEvents`)
A custom hook that manages the EventSource connection.
*   Connects to `/v1/runs/{id}/events`.
*   Parses JSON data stream.
*   Dispatches updates to Zustand store.
*   Handles reconnection automatically.

### B. Wallet Execution
Inside `TransactionCard`:
1.  User clicks "Approve".
2.  App calls `api.approveRun(runId)`.
3.  App calls `api.executeRun(runId)` -> gets `tx_requests`.
4.  App uses `wagmi.useSendTransaction()` to prompt MetaMask.
5.  On success, calls `api.submitTxHash(txHash)`.

## 6. Design System Implementation

Using Tailwind generic classes in `globals.css` for consistency:
```css
@layer components {
  .glass-panel {
    @apply bg-white/5 backdrop-blur-md border border-white/10;
  }
  .text-gradient {
    @apply bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent;
  }
}
```
