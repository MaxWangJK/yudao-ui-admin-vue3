import { Graph, GraphDataModel, CellState, GraphPluginConstructor, InternalEvent, Cell, RectangleShape } from "@maxgraph/core";
import { WuCustomGeometryClass } from "./WuCustomGeometryClass";
import { WuConnectionHandler } from "./WuConnectionHandler";
import { ElMessage } from "element-plus";
import { flowEventBus } from '../events';
import { CustomPopupMenuHandler } from '../handlers/CustomPopupMenuHandler';
import { KeyHandler } from '../handlers/KeyHandler';
import { WuConstraintHandler } from "../handlers/WuConstraintHandler";
import { Codec, utils, ModelXmlSerializer } from "@maxgraph/core";

export class WuCustomGraph extends Graph {
  private copiedStyle: any = null;
  private isStyleBrushActive = false;
  private keyHandler: KeyHandler;

  constructor(container: HTMLElement, model: GraphDataModel, plugins: GraphPluginConstructor[]) {
      super(container, model, plugins);
    this.initDoubleClickHandler();
    this.initClickHandler();
    this.initStyleBrush();
    this.initEdgeAnimation();
    this.initConnectorShape();
    this.initPopupMenu();
    this.keyHandler = new KeyHandler(this);

    // // 添加选中状态变化监听
    this.addListener(InternalEvent.CLICK, (sender, evt) => {
      const cells = this.getSelectionCells();
      flowEventBus.emit('selection-changed', cells);
      console.log('select....')
      flowEventBus.emit('node-selected', cells);
    });

    flowEventBus.on('apply-graph-style', (style: any) => {
      this.applyGraphStyle(style);
    });

    this.initTableEditor();

    // 注册表格形状
    this.getStylesheet().putCellStyle('table', {
      shape: 'html',
      whiteSpace: 'wrap',
      verticalAlign: 'top',
      align: 'left',
      overflow: 'visible'
    });

    // 监听对齐事件
    flowEventBus.on('align-cells', (type: string) => {
      this.alignCells(type);
    });
  }

  private initDoubleClickHandler() {
    // 监听双击事件
    this.addListener(InternalEvent.CLICK, () => {
      flowEventBus.emit('hide-text-toolbar');
    });
    this.addListener(InternalEvent.DOUBLE_CLICK, (sender: any, evt: any) => {
      flowEventBus.emit('hide-text-toolbar');
      const cell = evt.getProperty('cell');
      if (cell && cell.isVertex()) {
        // 获取节点的值（标签）
        const label = cell.getValue() || '未命名节点';
        // 显示提示信息
        ElMessage({
          message: `双击了节点: ${label}`,
          type: 'info',
          duration: 2000
        });
      }
    });
  }

  private initClickHandler() {
    this.addListener(InternalEvent.DOUBLE_CLICK, (sender: any, evt: any) => {
      // 先隐藏工具栏
      flowEventBus.emit('hide-text-toolbar');
      const cell = evt.getProperty('cell');
      if (cell && cell.isVertex()) {
        // 获取点击位置
        const x = evt.getProperty('event').clientX;
        const y = evt.getProperty('event').clientY;

        // 获取当前节点的样式
        const style = cell.getStyle();

        // 延迟一下再显示工具栏，避免闪烁
        setTimeout(() => {
          flowEventBus.emit('show-text-toolbar', {
            position: { left: `${x}px`, top: `${y + 20}px` },
            cell,
            style: {
              fontFamily: style.fontFamily || 'Arial',
              fontSize: style.fontSize || 14,
              fontColor: style.fontColor || '#000000',
              fontWeight: style.fontWeight || 'normal',
              textDecoration: style.textDecoration || 'none'
            }
          });
        }, 100);
      }
    });
  }

  private initStyleBrush() {
    flowEventBus.on('activate-style-brush', (style: any) => {
      this.isStyleBrushActive = true;
      this.copiedStyle = style;
    });

    flowEventBus.on('deactivate-style-brush', () => {
      this.isStyleBrushActive = false;
      this.copiedStyle = null;
    });

    this.addListener(InternalEvent.CLICK, (sender: any, evt: any) => {
      if (this.isStyleBrushActive && this.copiedStyle) {
        const cell = evt.getProperty('cell');
        if (cell && cell.isVertex()) {
          // 应用复制的样式
          flowEventBus.emit('update-text-style', this.copiedStyle);
          // 通知样式已应用
          flowEventBus.emit('style-brush-applied');
          this.isStyleBrushActive = false;
          this.copiedStyle = null;
        }
      }
    });
  }


  private initEdgeAnimation() {
    this.addListener(InternalEvent.CLICK, (sender: any, evt: any) => {
      const cell = evt.getProperty('cell');
      if (cell && cell.isEdge()) {
        const state = this.view.getState(cell);
        if (state) {
          // 创建动画效果
          const animate = () => {
            state.shape.node.style.strokeDasharray = '5,5';
            state.shape.node.style.animation = 'flowLine 1s linear infinite';
          };

          // 添加动画样式
          const style = document.createElement('style');
          style.textContent = `
            @keyframes flowLine {
              from {
                stroke-dashoffset: 10;
              }
              to {
                stroke-dashoffset: 0;
              }
            }
          `;
          document.head.appendChild(style);

          // 应用动画
          animate();

          // 3秒后移除动画
          setTimeout(() => {
            if (state?.shape?.node) {
              state.shape.node.style.strokeDasharray = '';
              state.shape.node.style.animation = '';
            }
          }, 3000);
        }
      }
    });
  }

  private initConnectorShape() {
    this.getStylesheet().putCellStyle('connector', {
      shape: 'ellipse',
      perimeter: 'ellipsePerimeter',
      fillColor: '#fff',
      strokeColor: '#5b8ffa',
      strokeWidth: 2,
      image: `data:image/svg+xml,${encodeURIComponent(`
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="white" stroke="#5b8ffa" stroke-width="2"/>
          <circle cx="12" cy="12" r="4" fill="#5b8ffa"/>
        </svg>
      `)}`,
      imageWidth: 24,
      imageHeight: 24,
      imageAlign: 'center',
      verticalAlign: 'middle'
    });
  }

  private initPopupMenu() {
    new CustomPopupMenuHandler();
  }

  private initTableEditor() {
    this.addListener(InternalEvent.DOUBLE_CLICK, (sender: any, evt: any) => {
      const cell = evt.getProperty('cell');
      if (cell && cell.isVertex() && cell.getStyle()['shape'] === 'table') {
        const tableConfig = cell.getStyle()['tableConfig'];
        flowEventBus.emit('edit-table', {
          cell,
          config: tableConfig
        });
      }
    });

    flowEventBus.on('table-updated', ({ cell, html, config }) => {
      this.model.beginUpdate();
      try {
        const style = { ...cell.getStyle() };
        style.value = html;
        style.tableConfig = config;
        this.setCellStyle(style, cell);
      } finally {
        this.model.endUpdate();
      }
    });
  }

    getAllConnectionConstraints = (terminal: CellState | null, _source: boolean) => {
      // Overridden to define per-geometry connection points
      return (terminal?.cell?.geometry as WuCustomGeometryClass)?.constraints ?? null;
    };
    createConnectionHandler() {
    const r = new WuConnectionHandler(this);
    r.constraintHandler = new WuConstraintHandler(this);
    return r;
  }

  handleStyleApply({ style, cells }: { style: any, cells: any[] | null }) {
    const model = this.model;
    model.beginUpdate();
    console.log(model.cells);
    try {
      if (cells) {
        // 应用到指定的节点
        cells.forEach(cell => {
          if (cell.isVertex()) {
            // 应用节点样式
            this.setCellStyle({
              fillColor: style.nodeStyle.backgroundColor,
              strokeColor: style.nodeStyle.borderColor,
              fontColor: style.nodeStyle.color
            }, cell);
          } else if (cell.isEdge()) {
            // 应用边的样式
            this.setCellStyle({
              strokeColor: style.edgeStyle.strokeColor,
              strokeWidth: style.edgeStyle.strokeWidth
            }, cell);
          }
        });
      } else {
        // 应用到所有节点
        const allCells = this.model.cells
        Object.values(allCells).forEach(cell => {
          if (cell.isVertex()) {
            this.setCellStyle({
              fillColor: style.nodeStyle.backgroundColor,
              strokeColor: style.nodeStyle.borderColor,
              fontColor: style.nodeStyle.color
            }, [cell]);
          } else if (cell.isEdge()) {
            this.setCellStyle({
              strokeColor: style.edgeStyle.strokeColor,
              strokeWidth: style.edgeStyle.strokeWidth
            }, [cell]);
          }
        });
      }
    } finally {
      model.endUpdate();
    }
  }

  private applyGraphStyle(style: any) {
    let cells = this.getSelectionCells();
    console.log(cells);
    if (cells.length === 0) {
      cells = Object.values(this.model.cells);
    }
    if (!cells.length) {
      return;
    }
    this.model.beginUpdate();
    try {
      cells.forEach(cell => {
        if (cell.isVertex()) {
          const newStyle = {
            ...cell.getStyle(),
            fillColor: style.nodeStyle.backgroundColor,
            strokeColor: style.nodeStyle.borderColor,
            fontColor: style.nodeStyle.color
          };
          this.setCellStyle(newStyle, [cell]);
        } else if (cell.isEdge()) {
          const newStyle = {
            ...cell.getStyle(),
            strokeColor: style.edgeStyle.strokeColor,
            strokeWidth: style.edgeStyle.strokeWidth
          };
          this.setCellStyle(newStyle, [cell]);
        }
      });
    } finally {
      this.model.endUpdate();
    }
  }

  getGraphData() {

    const serializer = new ModelXmlSerializer(this.model)
    return serializer.export()

  }

  loadGraphData(data: string) {
    const model = new GraphDataModel();
    const serializer = new ModelXmlSerializer(model);
    serializer.import(data);
  }

  getGraphSvg() {
    const scale = 1
    const bounds = this.getGraphBounds()
    
    return `<svg width="${bounds.width * scale}" height="${bounds.height * scale}" 
            xmlns="http://www.w3.org/2000/svg">
      ${this.container.innerHTML}
    </svg>`
  }

  // 对齐功能
  alignCells = (type: string) => {
    const cells = this.getSelectionCells();
    if (cells.length < 2) return;
    
    this.model.beginUpdate();
    try {
      const bounds = cells.map(cell => this.getBoundingBox([cell]));
      const first = bounds[0];
      
      switch (type) {
        case 'left':
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], first.x - bound.x, 0);
          });
          break;
        case 'center':
          const centerX = first.x + first.width / 2;
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], centerX - (bound.x + bound.width / 2), 0);
          });
          break;
        case 'right':
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], (first.x + first.width) - (bound.x + bound.width), 0);
          });
          break;
        case 'top':
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], 0, first.y - bound.y);
          });
          break;
        case 'middle':
          const centerY = first.y + first.height / 2;
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], 0, centerY - (bound.y + bound.height / 2));
          });
          break;
        case 'bottom':
          bounds.slice(1).forEach((bound, i) => {
            this.moveCells([cells[i + 1]], 0, (first.y + first.height) - (bound.y + bound.height));
          });
          break;
        case 'distributeHorizontally':
          const sortedX = [...cells].sort((a, b) => this.getBoundingBox([a]).x - this.getBoundingBox([b]).x);
          const totalWidth = this.getBoundingBox([sortedX[sortedX.length - 1]]).x - this.getBoundingBox([sortedX[0]]).x;
          const spacing = totalWidth / (cells.length - 1);
          sortedX.slice(1, -1).forEach((cell, i) => {
            const targetX = this.getBoundingBox([sortedX[0]]).x + spacing * (i + 1);
            const currentX = this.getBoundingBox([cell]).x;
            this.moveCells([cell], targetX - currentX, 0);
          });
          break;
        case 'distributeVertically':
          const sortedY = [...cells].sort((a, b) => this.getBoundingBox([a]).y - this.getBoundingBox([b]).y);
          const totalHeight = this.getBoundingBox([sortedY[sortedY.length - 1]]).y - this.getBoundingBox([sortedY[0]]).y;
          const spacingY = totalHeight / (cells.length - 1);
          sortedY.slice(1, -1).forEach((cell, i) => {
            const targetY = this.getBoundingBox([sortedY[0]]).y + spacingY * (i + 1);
            const currentY = this.getBoundingBox([cell]).y;
            this.moveCells([cell], 0, targetY - currentY);
          });
          break;
      }
    } finally {
      this.model.endUpdate();
    }
  }
}
