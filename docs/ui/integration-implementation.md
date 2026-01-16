# Nexora Frontend Integration Architecture (Stack Agnostic)

This document describes the architectural implementation of the frontend services integrating with the Nexora Backend. It focuses on the *patterns* rather than specific framework syntax.

## 1. Service Layer (The Gateway)
**Pattern**: Singleton API Client
**purpose**: Centralize all HTTP interactions and error handling.

### Core Contracts
*   **Request Logging**: All egress traffic is logged (method, URL, payload) for debugging.
*   **Response Handling**: Responses are typed interfaces (e.g., `ChatResponse`) mapped strictly to backend JSON schemas.

### Key Methods
*   **`postChat(input)`**:
    *   **Input**: User text + Session Metadata (`conversation_id`, `wallet_address`).
    *   **Behavior**: Sends `defer_start: true` to request an immediate Run ID.
*   **`getRunArtifacts(runId)`**:
    *   **Trigger**: Called only when the backend signals a "heavy" state change (e.g., waiting for approval).
    *   **Output**: Returns complex objects (Markdown plans, Transaction payloads).
*   **`Lifecycle Actions`**: `approveRun`, `executeRun` (simple POST signals).

## 2. State Management (Global Store)
**Pattern**: Client-Side Global Store (Ephemeral)
**Purpose**: decoupling UI components from API logic.

### Chat Store (Session State)
*   **Persistence**: Holds `conversationId` (must survive page reloads/navigation).
*   **UI State**: Line-by-line message history (`user` vs `assistant`).

### Run Store (Execution State)
*   **Scope**: Active "Action" execution only. Cleared or replaced on new Action.
*   **Components**:
    *   **Timeline Steps**: List of executed nodes (e.g., "Planning Agent", "Safety Check").
    *   **Artifacts**: The "outputs" requiring user attention (e.g., a Transaction to sign).

## 3. Event Orchestration (The "Nervous System")
**Pattern**: Server-Sent Events (SSE) Listener
**Purpose**: Real-time reaction to backend reasoning without polling.

### Logic Flow
1.  **Subscription**: Frontend opens a persistent connection to `GET /runs/{id}/events`.
2.  **Event: `run_step`**:
    *   **Payload**: Step Name (`PLAN_TX`), Status (`current`/`done`).
    *   **Action**: Update the **Timeline** Store. Map technical names to friendly names (e.g., `PLAN_TX` -> "Planning Agent").
3.  **Event: `run_status`**:
    *   **Payload**: Macro Status (e.g., `AWAITING_APPROVAL`).
    *   **Action**: If status is *Actionable* (requires user input), trigger the **Service Layer** to fetch full Artifacts.

## 4. UI Wiring (The "View")
**Pattern**: Conditional Rendering based on Store State

### Artifact Inspector
A dedicated UI region observes the **Run Store's Artifacts** list.
*   **Priority 1**: `BalanceAlert` (If `input_request` has low balance flag).
*   **Priority 2**: `ConsensusCard` (If a Plan exists).
*   **Priority 3**: `TransactionCard` (If a Tx is ready to sign).

### Transaction Execution
**Pattern**: Wallet Provider Integration
*   The frontend acts as the bridge between the **Backend's Intent** (Tx Data) and the **Blockchain** (Wallet Provider).
*   **Flow**:
    1.  Read `to`, `data`, `value` from Artifact.
    2.  Prompt User Wallet (e.g., MetaMask) to sign.
    3.  On Broadcast: Send the resulting `txHash` back to the Backend.
