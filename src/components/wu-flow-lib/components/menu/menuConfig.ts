export const menuConfig = [
  {
    key: 'file',
    label: '文件',
    children: [
      { key: 'new', label: '新建', icon: 'Document', shortcut: 'Ctrl+N' },
      { key: 'open', label: '打开', icon: 'FolderOpened', shortcut: 'Ctrl+O' },
      { key: 'save', label: '保存', icon: 'Download', shortcut: 'Ctrl+S' },
      { type: 'divider' },
      { key: 'exportImage', label: '导出图片', icon: 'Picture', shortcut: 'Ctrl+E' },
      { key: 'exportJson', label: '导出JSON', icon: 'Document' }
    ]
  },
  {
    key: 'edit',
    label: '编辑',
    children: [
      { key: 'undo', label: '撤销', icon: 'Back', shortcut: 'Ctrl+Z' },
      { key: 'redo', label: '重做', icon: 'Right', shortcut: 'Ctrl+Y' },
      { type: 'divider' },
      { key: 'cut', label: '剪切', icon: 'Scissors', shortcut: 'Ctrl+X' },
      { key: 'copy', label: '复制', icon: 'Document', shortcut: 'Ctrl+C' },
      { key: 'paste', label: '粘贴', icon: 'DocumentCopy', shortcut: 'Ctrl+V' },
      { type: 'divider' },
      { key: 'delete', label: '删除', icon: 'Delete', shortcut: 'Delete' },
      { key: 'selectAll', label: '全选', icon: 'Select', shortcut: 'Ctrl+A' }
    ]
  },
  {
    key: 'select',
    label: '选择',
    children: [
      { key: 'selectAll', label: '全选', icon: 'Select' },
      { key: 'invertSelect', label: '反选', icon: 'RefreshRight' },
      { key: 'cancelSelect', label: '取消选择', icon: 'Close' }
    ]
  },
  {
    label: '视图',
    key: 'view',
    children: [
      { key: 'zoomIn', label: '放大', icon: 'ZoomIn' },
      { key: 'zoomOut', label: '缩小', icon: 'ZoomOut' },
      { key: 'fit', label: '适应画布', icon: 'FullScreen' },
      { type: 'divider' },
      { key: 'showGrid', label: '显示网格', type: 'checkbox', checked: true },
      { key: 'showMinimap', label: '显示缩略图', type: 'checkbox', checked: true }
    ]
  },
  {
    label: '插入',
    key: 'insert',
    children: [
      { label: '图片', key: 'insertImage', icon: 'Picture' },
      { label: '表格', key: 'insertTable', icon: 'Grid' },
      { label: '文本', key: 'insertText', icon: 'EditPen' }
    ]
  },
  {
    key: 'canvas',
    label: '画布',
    children: [
      { key: 'backgroundColor', label: '背景颜色', icon: 'Brush', type: 'color', value: '#ffffff' },
      { key: 'gridSize', label: '网格大小', icon: 'Grid', type: 'number', value: 10, min: 5, max: 50 },
      { key: 'canvasSize', label: '画布大小', icon: 'FullScreen', type: 'size', 
        value: { width: 1000, height: 800 } }
    ]
  },
  {
    label: '排列',
    key: 'arrange',
    children: [
      { key: 'hierarchicalLayout', label: '层次布局', icon: 'Sort' },
      { key: 'circleLayout', label: '圆形布局', icon: 'CirclePlus' },
      { key: 'organicLayout', label: '有机布局', icon: 'Connection' },
      { type: 'divider' },
      { key: 'bringToFront', label: '置于顶层', icon: 'TopRight' },
      { key: 'sendToBack', label: '置于底层', icon: 'BottomLeft' }
    ]
  }
] 