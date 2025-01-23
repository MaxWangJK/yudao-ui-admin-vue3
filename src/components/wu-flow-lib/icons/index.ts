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
  </svg>`,

  // 基础形状节点图标
  Rectangle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="6" width="16" height="12" stroke-width="2"/>
  </svg>`,

  Ellipse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <ellipse cx="12" cy="12" rx="8" ry="6" stroke-width="2"/>
  </svg>`,

  DoubleEllipse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <ellipse cx="12" cy="12" rx="8" ry="6" stroke-width="2"/>
    <ellipse cx="12" cy="12" rx="5" ry="3.5" stroke-width="2"/>
  </svg>`,

  Rhombus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 4L20 12L12 20L4 12L12 4Z" stroke-width="2"/>
  </svg>`,

  Line: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <line x1="4" y1="12" x2="20" y2="12" stroke-width="2"/>
  </svg>`,

  Image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="4" width="16" height="16" stroke-width="2"/>
    <circle cx="8.5" cy="8.5" r="2" stroke-width="2"/>
    <path d="M4 19L8 15L12 19" stroke-width="2"/>
    <path d="M12 19L16 15L20 19" stroke-width="2"/>
  </svg>`,

  ArrowConnector: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke-width="2"/>
    <circle cx="4" cy="12" r="2" stroke-width="2"/>
  </svg>`,

  Label: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 6h16M4 12h16M4 18h12" stroke-width="2"/>
  </svg>`,

  Cylinder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M6 7C6 5.89543 8.68629 5 12 5C15.3137 5 18 5.89543 18 7V17C18 18.1046 15.3137 19 12 19C8.68629 19 6 18.1046 6 17V7Z" stroke-width="2"/>
    <path d="M6 7C6 8.10457 8.68629 9 12 9C15.3137 9 18 8.10457 18 7" stroke-width="2"/>
  </svg>`,

  Swimlane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="4" width="16" height="16" stroke-width="2"/>
    <line x1="4" y1="8" x2="20" y2="8" stroke-width="2"/>
    <line x1="12" y1="8" x2="12" y2="20" stroke-width="2"/>
  </svg>`,

  Connector: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="6" cy="12" r="2" stroke-width="2"/>
    <circle cx="18" cy="12" r="2" stroke-width="2"/>
    <line x1="8" y1="12" x2="16" y2="12" stroke-width="2"/>
  </svg>`,

  Actor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="12" cy="7" r="3" stroke-width="2"/>
    <path d="M12 10v7M8 20h8M8 14l4-4l4 4" stroke-width="2"/>
  </svg>`,

  Cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M6.5 15.5C5.11929 15.5 4 14.3807 4 13C4 11.6193 5.11929 10.5 6.5 10.5C6.57089 10.5 6.64124 10.5032 6.71092 10.5097C7.06447 8.48561 8.85496 7 11 7C13.2091 7 15 8.79086 15 11C15 11.1839 14.9859 11.3643 14.9587 11.5402C15.4882 11.1963 16.1204 11 16.8 11C18.5673 11 20 12.4327 20 14.2C20 15.9673 18.5673 17.4 16.8 17.4H7.2C6.53726 17.4 6 16.8627 6 16.2C6 15.5373 6.53726 15 7.2 15H6.5Z" stroke-width="2"/>
  </svg>`,

  Triangle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 4L20 18H4L12 4Z" stroke-width="2"/>
  </svg>`,

  Hexagon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 4L19 8V16L12 20L5 16V8L12 4Z" stroke-width="2"/>
  </svg>`,

  // UML 图标
  ClassIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2"/>
    <line x1="2" y1="14" x2="22" y2="14" stroke="currentColor" stroke-width="2"/>
  </svg>`,

  InterfaceIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
    <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
    <line x1="2" y1="14" x2="22" y2="14" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
  </svg>`,

  PackageIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <path d="M2,2 h8 v4 h12 v16 h-20 z" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`,

  ComponentIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="1" y="8" width="6" height="3" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="1" y="13" width="6" height="3" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="17" y="8" width="6" height="3" fill="none" stroke="currentColor" stroke-width="2"/>
    <rect x="17" y="13" width="6" height="3" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`,

  AggregationIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <path d="M2,12 L12,2 L22,12 L12,22 Z" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`,

  CompositionIcon: `<svg viewBox="0 0 24 24" width="24" height="24">
    <path d="M2,12 L12,2 L22,12 L12,22 Z" fill="currentColor" stroke="currentColor" stroke-width="2"/>
  </svg>`,

  Note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke-width="2"/>
    <path d="M14 2v6h6" stroke-width="2"/>
    <line x1="8" y1="13" x2="16" y2="13" stroke-width="2"/>
    <line x1="8" y1="17" x2="16" y2="17" stroke-width="2"/>
  </svg>`,

  Text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <text x="4" y="16" font-size="16" font-family="Arial" fill="currentColor">Aa</text>
    <line x1="4" y1="19" x2="20" y2="19" stroke-width="2"/>
  </svg>`,

  Star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z" stroke-width="2"/>
  </svg>`,

  VSwimlane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="2" y="2" width="20" height="20" stroke-width="2"/>
    <line x1="8" y1="2" x2="8" y2="22" stroke-width="2"/>
    <line x1="16" y1="2" x2="16" y2="22" stroke-width="2"/>
  </svg>`,

  HSwimlane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="2" y="2" width="20" height="20" stroke-width="2"/>
    <line x1="2" y1="8" x2="22" y2="8" stroke-width="2"/>
    <line x1="2" y1="16" x2="22" y2="16" stroke-width="2"/>
  </svg>`,
  TableIcon: `
<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none">
  <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
  <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
  <line x1="3" y1="15" x2="21" y2="15" stroke-width="2"/>
  <line x1="9" y1="3" x2="9" y2="21" stroke-width="2"/>
  <line x1="15" y1="3" x2="15" y2="21" stroke-width="2"/>
</svg>
`,
  SimpleTableIcon: `
<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none">
  <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
  <line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/>
  <line x1="3" y1="15" x2="21" y2="15" stroke-width="2"/>
  <line x1="9" y1="3" x2="9" y2="21" stroke-width="2"/>
</svg>
`
}

export const ToolbarIcons = {
  // ... 其他图标 ...

  // 背景颜色图标
  backgroundColor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="2" stroke-width="2"/>
    <path d="M4 8h16" stroke-width="2"/>
    <path d="M8 12h8" stroke-width="2" stroke-dasharray="2"/>
  </svg>`,

  // 节点颜色图标
  nodeColor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 2L2 12L12 22L22 12L12 2Z" stroke-width="2"/>
    <circle cx="12" cy="12" r="4" stroke-width="2"/>
    <path d="M12 6V8M12 16V18M6 12H8M16 12H18" stroke-width="2"/>
  </svg>`,

  // 网格图标
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 4h16v16H4V4z" stroke-width="2"/>
    <path d="M4 12h16M12 4v16" stroke-width="1" stroke-dasharray="2"/>
  </svg>`,

  // 导出图标
  export: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 3v12M7 8l5-5 5 5" stroke-width="2"/>
    <path d="M4 14v4a2 2 0 002 2h12a2 2 0 002-2v-4" stroke-width="2"/>
  </svg>`,

  // 撤销图标
  undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M3 7v6h6" stroke-width="2"/>
    <path d="M3 13c0-4.97 4.03-9 9-9 4.97 0 9 4.03 9 9s-4.03 9-9 9" stroke-width="2"/>
  </svg>`,

  // 重做图标
  redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M21 7v6h-6" stroke-width="2"/>
    <path d="M21 13c0-4.97-4.03-9-9-9-4.97 0-9 4.03-9 9s4.03 9 9 9" stroke-width="2"/>
  </svg>`,

  // 删除图标
  delete: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 7h16M10 11v6M14 11v6" stroke-width="2"/>
    <path d="M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12" stroke-width="2"/>
    <path d="M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" stroke-width="2"/>
  </svg>`,

  // 适应画布图标
  fit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 4h16v16H4V4z" stroke-width="2"/>
    <path d="M9 9h6v6H9V9z" stroke-width="2"/>
    <path d="M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5" stroke-width="2"/>
  </svg>`,

  // 缩小图标
  zoomOut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="11" cy="11" r="7" stroke-width="2"/>
    <path d="M16 16l4 4" stroke-width="2"/>
    <path d="M8 11h6" stroke-width="2"/>
  </svg>`,

  // 放大图标
  zoomIn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <circle cx="11" cy="11" r="7" stroke-width="2"/>
    <path d="M16 16l4 4" stroke-width="2"/>
    <path d="M8 11h6M11 8v6" stroke-width="2"/>
  </svg>`,

  // 返回图标
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M15 4l-8 8 8 8" stroke-width="2"/>
  </svg>`,

  // 直线图标
  straightLine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 12h16" stroke-width="2"/>
  </svg>`,

  // 折线图标
  orthogonalLine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 12h8v-6h8" stroke-width="2"/>
  </svg>`,

  // 曲线图标
  curvedLine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M4 12C8 12 16 4 20 12" stroke-width="2"/>
  </svg>`,

  borderColor: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
    <path d="M17.75 7L14 3.25l-10 10V17h3.75l10-10zm2.96-2.96c.39-.39.39-1.02 0-1.41L18.37.29c-.39-.39-1.02-.39-1.41 0L15 2.25 18.75 6l1.96-1.96z"/>
    <path d="M0 20h24v4H0z"/>
  </svg>`,
  borderStyle: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
    <path d="M3 16h18v2H3zm0-5h18v2H3zm0-5h18v2H3z"/>
  </svg>`,
  borderWidth: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
    <path d="M3 17h18v1H3z"/>
    <path d="M3 12h18v2H3z"/>
    <path d="M3 5h18v3H3z"/>
  </svg>`,

  // 对齐图标
  alignLeft: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 128h64v768h-64z M256 320h512v128H256z M256 576h320v128H256z" fill="currentColor"/>
  </svg>`,
  
  alignCenter: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M480 128h64v768h-64z M256 320h512v128H256z M352 576h320v128H352z" fill="currentColor"/>
  </svg>`,
  
  alignRight: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M832 128h64v768h-64z M256 320h512v128H256z M448 576h320v128H448z" fill="currentColor"/>
  </svg>`,
  
  alignTop: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 128h768v64H128z M320 256h128v512H320z M576 256h128v320H576z" fill="currentColor"/>
  </svg>`,
  
  alignMiddle: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 480h768v64H128z M320 256h128v512H320z M576 352h128v320H576z" fill="currentColor"/>
  </svg>`,
  
  alignBottom: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 832h768v64H128z M320 256h128v512H320z M576 448h128v320H576z" fill="currentColor"/>
  </svg>`,
  
  distributeHorizontally: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 128h64v768h-64z M832 128h64v768h-64z M448 320h128v384H448z" fill="currentColor"/>
  </svg>`,
  
  distributeVertically: `<svg viewBox="0 0 1024 1024" width="16" height="16">
    <path d="M128 128h768v64H128z M128 832h768v64H128z M320 448h384v128H320z" fill="currentColor"/>
  </svg>`,
};

export const MenuIcons = {
  delete: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,
  copy: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2v-4" stroke-width="2"/>
    <path d="M8 12h11c1.1 0 2-.9 2-2v-4H8v4z"/></svg>`,
  image: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
  </svg>`
};

// UML 图标定义
export const UMLIcons = {
  Class: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2"/>
      <line x1="2" y1="14" x2="22" y2="14" stroke="currentColor" stroke-width="2"/>
    </svg>
  `,

  Interface: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2"/>
      <text x="6" y="6" font-size="6" fill="currentColor">«interface»</text>
    </svg>
  `,

  Package: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <path d="M2,2 h6 v4 h14 v16 h-20 v-20" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>
  `,

  Component: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"/>
      <rect x="1" y="8" width="4" height="3" fill="currentColor"/>
      <rect x="19" y="8" width="4" height="3" fill="currentColor"/>
      <rect x="8" y="1" width="3" height="4" fill="currentColor"/>
      <rect x="8" y="19" width="3" height="4" fill="currentColor"/>
    </svg>
  `,

  Object: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2"/>
      <text x="6" y="6" font-size="6" font-style="italic" fill="currentColor">object</text>
    </svg>
  `,

  Enumeration: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="2"/>
      <text x="6" y="6" font-size="6" fill="currentColor">«enumeration»</text>
    </svg>
  `,

  Association: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2"/>
      <polygon points="18,8 22,12 18,16" fill="currentColor"/>
    </svg>
  `,

  Inheritance: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2"/>
      <polygon points="16,8 22,12 16,16" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>
  `,

  Implementation: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
      <polygon points="16,8 22,12 16,16" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>
  `,

  Dependency: `
    <svg viewBox="0 0 24 24" width="24" height="24">
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
      <polygon points="18,8 22,12 18,16" fill="currentColor"/>
    </svg>
  `,
};

