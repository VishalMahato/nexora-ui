# 02 Component Library

## 1. Chat Interface (The Core)

### Chat Bubble (User)
*   **Appearance**: Minimal, right-aligned.
*   **Style**: `bg-primary-core` (or gradient), `text-white`, rounded corners (20px) except bottom-right.

### Chat Bubble (Assistant)
*   **Appearance**: Glass panel, left-aligned, max-width 80%.
*   **Style**: transparent background, `text-primary`.
*   **Content**: Markdown support (bold, lists, code blocks).
*   **Avatar**: Animated "Orb" or "Pulse" icon to show thinking state.

### Input Bar (Floating)
*   **Appearance**: Floating pill shape at the bottom center.
*   **Style**: Heavily frosted glass (`backdrop-filter: blur(20px)`), glowing border on focus.
*   **Elements**: Text area (auto-expanding), "Send" button (icon only), Quick Action buttons (optional).

## 2. Run Artifacts (The "Magic")

### Key Principle
Artifacts are embedded *within* the chat stream or appear in a dedicated "Active Run" panel.

### Timeline
*   **Structure**: Vertical list of steps (nodes).
*   **Step Item**:
    *   **Icon**: Checkmark (Done), Spinner (Running), Dot (Pending).
    *   **Label**: "Planning Transaction", "Simulating", "Checking Policy".
    *   **Animation**: Smooth slide-down as new steps appear.

### Consensus Card (Multi-Agent)
*   **Layout**: Grid of 4 small cards/badges.
*   **Agents**: Planner, Policy, Security, Judge.
*   **States**:
    *   *Green Check*: Approved.
    *   *Red X*: Rejected (with hover tooltip for reason).
    *   *Pulse*: Evaluating.

### Transaction Request Card (The "Contract")
*   **Header**: "Review Transaction" (H3).
*   **Body**:
    *   **From/To**: Visual arrows, token icons.
    *   **Amounts**: Large, clear typography.
    *   **Network cost**: Small, secondary text.
*   **Footer**:
    *   **Warning Banner**: If simulation relied on assumptions.
    *   **Actions**: "Approve" (Primary/Green), "Reject" (Secondary/Red).

### Input Form (Clarification)
*   **Context**: "I need a bit more info..."
*   **Fields**: Minimal styled inputs (underlined or glass-pill).
*   **Action**: "Resume Run" button.

## 3. Global Elements

### Toast Notifications
*   **Location**: Top-right or Bottom-right.
*   **Style**: Small glass strips.
*   **Types**: Info (Blue), Success (Green), Error (Red).

### Modal / Overlay
*   **Use Case**: Detailed JSON inspection, Settings.
*   **Style**: Full-screen blur (`backdrop-filter: blur(10px)`), central automated modal.
