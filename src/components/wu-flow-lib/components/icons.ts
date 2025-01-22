export const FlowIcons = {
  // 基础流程图标
  Start: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="12" cy="12" r="8" stroke-width="2"/>
  </svg>`,

  End: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="12" cy="12" r="8" stroke-width="2"/>
    <circle cx="12" cy="12" r="5" fill="currentColor"/>
  </svg>`,

  Process: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="6" width="16" height="12" stroke-width="2"/>
  </svg>`,

  Decision: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 4L20 12L12 20L4 12L12 4Z" stroke-width="2"/>
  </svg>`,

  Arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke-width="2"/>
  </svg>`,

  // UML节点图标
  Class: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="3" y="3" width="18" height="18" stroke-width="2"/>
    <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
    <line x1="3" y1="15" x2="21" y2="15" stroke-width="2"/>
  </svg>`,

  Interface: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="3" y="3" width="18" height="18" stroke-width="2" stroke-dasharray="4 2"/>
    <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
  </svg>`,

  Package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M3 3H10V7H21V21H3V3Z" stroke-width="2"/>
  </svg>`,

  Component: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M20 12L16 8L16 16L20 12Z" stroke-width="2"/>
    <rect x="4" y="6" width="12" height="12" stroke-width="2"/>
  </svg>`,

  Object: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
    <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
  </svg>`,

  Enumeration: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="3" y="3" width="18" height="18" stroke-width="2"/>
    <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
    <text x="7" y="15" font-size="8" fill="currentColor">enum</text>
  </svg>`,

  Association: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2"/>
  </svg>`,

  Inheritance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2"/>
    <path d="M14 6L20 12L14 18" fill="none" stroke-width="2"/>
  </svg>`,

  Implementation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M14 6L20 12L14 18" fill="none" stroke-width="2"/>
  </svg>`,

  Dependency: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M14 6L20 12L14 18" fill="none" stroke-width="2"/>
  </svg>`,

  // 高级组件图标
  SubProcess: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="6" width="16" height="12" stroke-width="2"/>
    <line x1="8" y1="12" x2="16" y2="12" stroke-width="2"/>
    <line x1="12" y1="8" x2="12" y2="16" stroke-width="2"/>
  </svg>`,

  Parallel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="6" width="16" height="12" stroke-width="2"/>
    <line x1="8" y1="9" x2="16" y2="9" stroke-width="2"/>
    <line x1="8" y1="12" x2="16" y2="12" stroke-width="2"/>
    <line x1="8" y1="15" x2="16" y2="15" stroke-width="2"/>
  </svg>`,

  Timer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="12" cy="12" r="8" stroke-width="2"/>
    <path d="M12 8v4l3 3" stroke-width="2"/>
  </svg>`
} 