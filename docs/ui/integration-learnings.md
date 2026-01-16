# Backend Integration Learnings & Behavioral Contracts

This document summarizes the subtle behavioral agreements ("handshakes") between the Nexora Frontend and Backend established during implementation.

## 1. The "Fire & Forget" Run Creation
**Context**: Initially, run creation was synchronous and slow (blocking until the entire graph finished).
**Optimization**:
*   **Flag**: Send `metadata: { defer_start: true }` in `POST /chat/route`.
*   **Behavior**: Backend returns a `run_id` *immediately*.
*   **Auto-Start**: The backend *automatically* kicks off the background task. The frontend **does not** need to call `POST /runs/{id}/start` manually.
*   **Client Action**: Just grab the `run_id` and immediately subscribe to SSE events.

## 2. Chat Context Persistence
**Context**: The backend is stateless regarding HTTP requests but stateful regarding "Conversations".
**Contract**:
*   **Client Duty**: The Client MUST generate a `conversation_id` (UUID) on session start.
*   **Persistence**: This ID must be sent with **every single request** to `/chat/route`.
*   **History**: optionally send `metadata: { history: [...] }` to help the LLM with context, though the backend maintains its own short-term memory keying off `conversation_id`.

## 3. Dynamic Response Handling (`ChatRouteResponse`)
The frontend must react dynamically to the `mode` and `run_ref`:

| Mode | Trigger | Client Action |
| :--- | :--- | :--- |
| `ACTION` | `response.run_ref.id` exists | Switch UI to "Run Inspector". Subscribe to SSE `/runs/{id}/events`. |
| `CLARIFY` | `response.questions` exists | Render inline chat chips/form for user input. |
| `GENERAL` | Just `assistant_message` | Render text bubble. |

## 4. Run Lifecycle via SSE
We don't poll; we listen.
*   **Endpoint**: `GET /runs/{id}/events`
*   **Event Types**:
    *   `run_step`: Timeline updates. **Nuance**: Backend sends updates for the *same* step (start vs done). Frontend must *upsert* (update if exists), not append duplicates.
    *   `run_status`: High-level state (e.g., `AWAITING_APPROVAL`).
    *   **Trigger**: When `run_status` is actionable (e.g., `AWAITING_APPROVAL`, `COMPLETED`), the frontend should fetch the full artifacts via `GET /runs/{id}?includeArtifacts=true`.

## 5. Artifact Nuances
*   **Agent Names**: Backend sends raw node names (`PLAN_TX`, `JUDGE_AGENT`). Frontend maps these to "Agentic" names ("Planning Agent", "Final Judge") for UX.
*   **Insufficient Balance**: Backend signals this via `input_request` artifact with `data.insufficient_balance = true`. Frontend renders a specific `BalanceAlert` component.

## 6. Web3 Context Injection
The backend is "wallet-aware" but "key-less".
*   **Requirement**: Frontend MUST inject `wallet_address` and `chain_id` from the connected wallet (Wagmi) into every `/chat/route` request.
*   **Why**: The backend uses this to query on-chain balances *before* planning transactions.

