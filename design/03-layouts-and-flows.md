# 03 Layouts and Flows

## 1. Main Layouts

### Desktop (Split View)
*   **Sidebar (Left, 250px)**:
    *   **Top**: Logo (Nexora).
    *   **Middle**: History (List of past chats, grouped by date).
    *   **Bottom**: User Profile / Wallet Status / Settings.
*   **Main Stage (Center)**:
    *   **Chat Stream**: Scrollable area for dialogue.
    *   **Input Area**: Pinned to bottom, floating above content.
*   **Inspector (Right, Optional/Collapsible, 350px)**:
    *   **Active Run Details**: Live timeline, JSON artifacts, Consensus card.
    *   *Note*: On smaller screens, this can be a drawer or embedded in chat.

### Mobile (Stack)
*   **Header**: Hamburger menu (History), Logo, Wallet.
*   **Main**: Chat stream only.
*   **Artifacts**: Rendered as cards inline within the chat.

## 2. Interaction Flows

### A. The "Action" Loop
1.  **Intent**: User types "Swap 1 ETH for USDC".
2.  **Thinking**: Input locks (optional), "Thinking..." indicator appears.
3.  **Plan Preview**: Assistant replies "I can help with that." + *Run Card* appears.
4.  **Live Updates**: *Run Card* acts as a live window (Events: `run_step`).
    *   Planner -> Done.
    *   Simulation -> Done.
5.  **Gate**: *Run Card* changes state to **"Waiting for Approval"** (`final_status == READY`).
    *   Primary Action: "Review & Sign".
6.  **Excution**:
    *   User clicks "Review & Sign" (`/approve` -> `/execute`).
    *   Wallet popup triggers (this is external).
    *   UI shows "Check your wallet..." spinner.
7.  **Done**: Transaction Hash appears as a clickable link. *Run Card* turns Green/Success.

### B. The "Clarify" Loop
1.  **Intent**: User types "Swap ETH".
2.  **Clarify**: Assistant replies "How much do you want to swap?" + *Input Form*.
3.  **Resume**:
    *   State: `final_status == NEEDS_INPUT` + `status == PAUSED`.
    *   User enters "1.5" -> Clicks "Resume" (`/resume`).
4.  **Continue**: Chat updates with "Resuming..." and creates a new *Run Card*.

### C. The "Block" Loop
1.  **Intent**: User types "Send 100 ETH to [Bad Address]".
2.  **Safety Check**: Run starts. Policy Agent flags address.
3.  **Block**: *Run Card* turns Red/Blocked (`final_status == BLOCKED`).
    *   Consensus Card shows Policy: **REJECTED**.
    *   Reason displayed: "Address is on blocklist."

## 3. Motion & Micro-interactions

*   **Entry**: Chat bubbles slide up and fade in (`transform: translateY(10px) -> 0`).
*   **Hover**: Cards lift slightly (`transform: scale(1.02)`), borders glow.
*   **Loading**: Skeleton loaders for timeline items while processing (shimmer effect).
*   **Typing**: Three bouncing dots for assistant thinking state.
