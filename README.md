# Nexora UI 🌌

> **Ethereal Intelligence Interface** for the Nexora Agentic Protocol.

Nexora UI is the modern, glassmorphic frontend for interaction with the Nexora Agentic Backend. It facilitates complex blockchain operations through a natural language chat interface, visualizing agent reasoning, planning, and execution in real-time.

## ✨ Features

*   **Agentic Chat Workflow**: Natural language intent analysis (Action -> Plan -> Execute).
*   **Real-time Visibility**: Live updates via Server-Sent Events (SSE) showing the agent's thought process ("Planning", "Safety Check", "Simulating").
*   **Proof of Work Artifacts**: Rich, interactive cards for Consensus Plans, Transaction Requests, and Safety Checks.
*   **Web3 Native**: Integrated Wallet connection (RainbowKit + Wagmi) and direct transaction signing.
*   **Deep Space Aesthetic**: Custom "Ethereal" design system with glassmorphism and motion.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **State Management**: [Zustand](https://github.com/pmndrs/zustand)
*   **Animation**: [Framer Motion](https://www.framer.com/motion/)
*   **Web3**: [Wagmi](https://wagmi.sh/) & [RainbowKit](https://www.rainbowkit.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites
*   Node.js v20+
*   Nexora Backend running at `http://localhost:8000`

### Local Development

1.  **Install Dependencies**
    ```bash
    npm install --legacy-peer-deps
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Docker Setup

Run the optimized production build in a container:

```bash
docker-compose up --build
```

Access the app at `http://localhost:3000`.

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router pages & layouts
├── components/
│   ├── artifacts/        # Rich UI cards (Consensus, TxRequest, Timeline)
│   ├── chat/             # Chat interface components
│   └── layout/           # Sidebar, SplitView, Providers
├── lib/
│   ├── api/              # API Client (Singleton)
│   ├── hooks/            # Custom hooks (useChat, useRunEvents)
│   ├── store/            # Zustand stores (useChatStore, useRunStore)
│   └── types/            # TypeScript definitions
├── public/               # Static assets
└── docs/                 # Detailed documentation
```

## 📚 Documentation

*   **[Integration Guide](docs/ui/integration-implementation.md)**: Technical architecture of the frontend services.
*   **[Behavioral Contracts](docs/ui/integration-learnings.md)**: Agreement between Frontend and Backend.
*   **[Design System](design/01-design-system.md)**: Colors, typography, and visual components.

## 🤝 Behavioral Contracts

The UI adheres to a "Fire and Forget" pattern with the backend:
1.  **Chat**: Sends `defer_start: true` to get an immediate Run ID.
2.  **Listen**: Subscribes to SSE `/runs/{id}/events` to track progress.
3.  **React**: Fetches full artifacts only when the backend signals a `run_status` change.

---

Built for **Nexora** 🧠
