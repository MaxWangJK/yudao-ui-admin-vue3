import { Graph, Cell } from '@maxgraph/core';

export class KeyHandler {
  private graph: Graph;
  private copiedCells: Cell[] = [];
  private pasteOffset = 30; // 粘贴时的偏移量

  constructor(graph: Graph) {
    this.graph = graph;
    this.init();
  }

  private init() {
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
  }

  private handleKeyDown(event: KeyboardEvent) {
    // Delete 键删除选中元素
    if (event.key === 'Delete') {
      this.handleDelete(event);
    }
    
    // Ctrl + C 复制
    if (event.ctrlKey && event.key === 'c') {
      this.handleCopy(event);
    }
    
    // Ctrl + V 粘贴
    if (event.ctrlKey && event.key === 'v') {
      this.handlePaste(event);
    }
    
    // Ctrl + Z 撤销
    if (event.ctrlKey && event.key === 'z') {
      this.handleUndo(event);
    }
    
    // Ctrl + Y 重做
    if (event.ctrlKey && event.key === 'y') {
      this.handleRedo(event);
    }
  }

  private handleDelete(event: KeyboardEvent) {
    const cells = this.graph.getSelectionCells();
    if (cells && cells.length > 0) {
      event.preventDefault();
      this.graph.model.beginUpdate();
      try {
        this.graph.removeCells(cells);
        this.graph.clearSelection();
      } finally {
        this.graph.model.endUpdate();
      }
    }
  }

  private handleCopy(event: KeyboardEvent) {
    const cells = this.graph.getSelectionCells();
    if (cells && cells.length > 0) {
      event.preventDefault();
      // 存储选中的单元格
      this.copiedCells = cells;
      
      // 可选：显示复制成功提示
      console.log('已复制', cells.length, '个元素');
    }
  }

  private handlePaste(event: KeyboardEvent) {
    if (this.copiedCells.length > 0) {
      event.preventDefault();
      this.graph.model.beginUpdate();
      try {
        // 克隆所有复制的单元格
        const clones = this.graph.cloneCells(this.copiedCells);
        
        // 为每个克隆的单元格添加偏移
        clones.forEach(clone => {
          if (clone.isVertex()) {
            const geo = clone.getGeometry();
            if (geo) {
              geo.x += this.pasteOffset;
              geo.y += this.pasteOffset;
            }
          }
        });

        // 插入克隆的单元格
        const parent = this.graph.getDefaultParent();
        this.graph.addCells(clones, parent);
        
        // 选中新粘贴的单元格
        this.graph.setSelectionCells(clones);

        // 增加下次粘贴的偏移量
        this.pasteOffset += 30;
        // 如果偏移太大，重置
        if (this.pasteOffset > 150) {
          this.pasteOffset = 30;
        }
      } finally {
        this.graph.model.endUpdate();
      }
    }
  }

  private handleUndo(event: KeyboardEvent) {
    event.preventDefault();
    this.graph.model.undo();
  }

  private handleRedo(event: KeyboardEvent) {
    event.preventDefault();
    this.graph.model.redo();
  }

  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown.bind(this));
  }
} 