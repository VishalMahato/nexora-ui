# 01 Design System

## 1. Aesthetic Direction

**Concept**: "Ethereal Intelligence"
**Keywords**: Glassmorphism, Neon Accents, Deep Space, Fluidity, Precision.

The UI should feel like a futuristic cockpit for a high-tech tool. It balances the "magic" of AI with the "solidity" of financial transactions.

## 2. Color Palette

### Backgrounds (Deep Space)
- `bg-core`: `#050510` (Almost black, slightly cool)
- `bg-surface-glass`: `rgba(20, 20, 35, 0.4)` (Backdrop filter: blur 20px)
- `bg-surface-elevated`: `rgba(40, 40, 60, 0.6)` (Backdrop filter: blur 40px)

### Primary Accents (The "Brain")
- `primary-glow`: `#6366F1` (Indigo-500)
- `primary-core`: `#818CF8` (Indigo-400)
- `primary-text`: `#C7D2FE` (Indigo-200)

### Action Accents (The "Pulse")
- `action-success`: `#10B981` (Emerald-500) -> Safe, Confirmed.
- `action-warning`: `#F59E0B` (Amber-500) -> Needs Attention, Checks.
- `action-danger`: `#EF4444` (Red-500) -> Blocked, High Risk.

### Text
- `text-primary`: `#F8FAFC` (Slate-50) -> High contrast for reading.
- `text-secondary`: `#94A3B8` (Slate-400) -> Meta data, labels.
- `text-muted`: `#475569` (Slate-600) -> Disabled state.

## 3. Typography

**Font Family**: `Inter` (Sans-serif) or `Outfit` (Modern, geometric).

- **H1 (Display)**: 32px, Bold, -0.02em tracking.
- **H2 (Section)**: 24px, SemiBold, -0.01em tracking.
- **H3 (Card Title)**: 18px, Medium.
- **Body**: 15px, Regular, 1.6 line-height (optimized for readability).
- **Mono (Code/Addresses)**: `JetBrains Mono` or `Fira Code`, 13px.

## 4. Effects & Shadows

### Glassmorphism
Elements should sit on "glass" layers to create depth without heaviness.
```css
.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}
```

### Neon Glows
Use subtle box-shadows to indicate active states or focus.
```css
.glow-primary {
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.4);
}
```

### Gradients
Use subtle linear gradients for buttons and borders to add a metallic/premium feel.

## 5. Spacing System

Based on an 8px grid.
- `rem` units preferred (1rem = 16px).
- `xs`: 4px, `sm`: 8px, `md`: 16px, `lg`: 24px, `xl`: 32px, `2xl`: 48px.

## 6. Iconography

Use a thin-stroke library like **Lucide** or **Phosphor Icons**.
- Stroke width: 1.5px or 2px.
- Color: Usually `text-secondary` unless active.
