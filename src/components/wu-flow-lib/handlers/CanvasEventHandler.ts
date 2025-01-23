import { Graph,ModelXmlSerializer} from "@maxgraph/core";
import { flowEventBus } from "../events";
import { WuFlowAction } from "../utils/flow-utils";
import { ElMessage } from 'element-plus';
import { ref } from 'vue';
import { HierarchicalLayout, CircleLayout, FastOrganicLayout } from "@maxgraph/core";

export class CanvasEventHandler {
  private showGrid = ref(true);
  private showTextToolbar = ref(false);
  private toolbarPosition = ref({ top: '0px', left: '0px' });
  private currentNodeStyle = ref({
    fontFamily: 'Arial',
    fontSize: 14,
    fontColor: '#000000',
    fontWeight: 'normal',
    textDecoration: 'none'
  });

  constructor(
    private wuFlowAction: WuFlowAction,
    private graph: Graph | null,
    private canvasRef: HTMLElement | undefined
  ) {
    this.initEvents();
  }

  private initEvents() {
    // 注册事件监听
    flowEventBus.on("zoom", this.handleZoom);
    flowEventBus.on("fit", this.handleFit);
    flowEventBus.on("delete", this.handleDelete);
    flowEventBus.on("export", this.handleExport);
    flowEventBus.on("undo", this.handleUndo);
    flowEventBus.on("reDo", this.handleReDo);
    flowEventBus.on("edge-style", this.handleEdgeStyle);
    flowEventBus.on("auto-layout", this.handleAutoLayout);
    flowEventBus.on('change-background', this.handleBackgroundChange);
    flowEventBus.on('toggle-grid', this.handleToggleGrid);
    flowEventBus.on('change-layout', this.handleLayoutChange);
    flowEventBus.on('change-font', this.handleFontChange);
    flowEventBus.on('change-node-color', this.handleNodeColorChange);
    flowEventBus.on('insert-image', this.handleInsertImage);
    flowEventBus.on('change-border-color', this.handleBorderColor);
    flowEventBus.on('change-border-style', this.handleBorderStyle);
    flowEventBus.on('change-border-width', this.handleBorderWidth);
    flowEventBus.on('file-new', this.handleNewFile);
    flowEventBus.on('file-open', this.handleOpenFile);
    flowEventBus.on('file-save', this.handleSaveFile);
    flowEventBus.on('file-export-image', this.handleExportImage);
    flowEventBus.on('file-export-json', this.handleExportJson);
    flowEventBus.on('cut', this.handleCut);
    flowEventBus.on('copy', this.handleCopy);
    flowEventBus.on('paste', this.handlePaste);
    flowEventBus.on('select-all', this.handleSelectAll);
    flowEventBus.on('invert-select', this.handleInvertSelect);
    flowEventBus.on('cancel-select', this.handleCancelSelect);
    flowEventBus.on('zoom-in', this.handleZoomIn);
    flowEventBus.on('zoom-out', this.handleZoomOut);
    flowEventBus.on('toggle-grid', this.handleToggleGrid);
    flowEventBus.on('toggle-minimap', this.handleToggleMinimap);
    flowEventBus.on('change-background-color', this.handleBackgroundColor);
    flowEventBus.on('change-grid-size', this.handleGridSize);
    flowEventBus.on('change-canvas-size', this.handleCanvasSize);
    flowEventBus.on('hierarchical-layout', this.handleHierarchicalLayout);
    flowEventBus.on('circle-layout', this.handleCircleLayout);
    flowEventBus.on('organic-layout', this.handleOrganicLayout);
    flowEventBus.on('bring-to-front', this.handleBringToFront);
    flowEventBus.on('send-to-back', this.handleSendToBack);
  }

  public destroy() {
    // 清理所有事件监听
    flowEventBus.off("zoom", this.handleZoom);
    flowEventBus.off("fit", this.handleFit);
    flowEventBus.off("delete", this.handleDelete);
    flowEventBus.off("export", this.handleExport);
    flowEventBus.off("undo", this.handleUndo);
    flowEventBus.off("reDo", this.handleReDo);
    flowEventBus.off("edge-style", this.handleEdgeStyle);
    flowEventBus.off("auto-layout", this.handleAutoLayout);
    flowEventBus.off('change-background', this.handleBackgroundChange);
    flowEventBus.off('toggle-grid', this.handleToggleGrid);
    flowEventBus.off('change-layout', this.handleLayoutChange);
    flowEventBus.off('change-font', this.handleFontChange);
    flowEventBus.off('change-node-color', this.handleNodeColorChange);
    flowEventBus.off('insert-image', this.handleInsertImage);
    flowEventBus.off('change-border-color', this.handleBorderColor);
    flowEventBus.off('change-border-style', this.handleBorderStyle);
    flowEventBus.off('change-border-width', this.handleBorderWidth);
    flowEventBus.off('file-new', this.handleNewFile);
    flowEventBus.off('file-open', this.handleOpenFile);
    flowEventBus.off('file-save', this.handleSaveFile);
    flowEventBus.off('file-export-image', this.handleExportImage);
    flowEventBus.off('file-export-json', this.handleExportJson);
    flowEventBus.off('cut', this.handleCut);
    flowEventBus.off('copy', this.handleCopy);
    flowEventBus.off('paste', this.handlePaste);
    flowEventBus.off('select-all', this.handleSelectAll);
    flowEventBus.off('invert-select', this.handleInvertSelect);
    flowEventBus.off('cancel-select', this.handleCancelSelect);
    flowEventBus.off('zoom-in', this.handleZoomIn);
    flowEventBus.off('zoom-out', this.handleZoomOut);
    flowEventBus.off('toggle-grid', this.handleToggleGrid);
    flowEventBus.off('toggle-minimap', this.handleToggleMinimap);
    flowEventBus.off('change-background-color', this.handleBackgroundColor);
    flowEventBus.off('change-grid-size', this.handleGridSize);
    flowEventBus.off('change-canvas-size', this.handleCanvasSize);
    flowEventBus.off('hierarchical-layout', this.handleHierarchicalLayout);
    flowEventBus.off('circle-layout', this.handleCircleLayout);
    flowEventBus.off('organic-layout', this.handleOrganicLayout);
    flowEventBus.off('bring-to-front', this.handleBringToFront);
    flowEventBus.off('send-to-back', this.handleSendToBack);
  }

  private handleZoom = (scale: number) => {
    this.graph?.zoomTo(scale);
  };

  private handleFit = () => {
    this.graph?.fit();
  };

  private handleDelete = () => {
    const cells = this.graph?.getSelectionCells();
    if (cells?.length) {
      this.graph?.removeCells(cells);
    }
  };

  private handleExport = () => {
    const exportedXml = this.wuFlowAction.getXmlSerializer();
    sessionStorage.setItem("flow-canvas-data", exportedXml);
  };

  private handleUndo = () => {
    // 撤销操作
  };

  private handleReDo = () => {
    // 重做操作
  };

  private handleEdgeStyle = (style: string) => {
    this.wuFlowAction.getDefaultEdgeStyle().edgeStyle = style;
  };

  private handleAutoLayout = () => {
    this.wuFlowAction.handleLayoutChange("hierarchical");
  };

  private handleBackgroundChange = (color: string) => {
    if (this.canvasRef) {
      this.canvasRef.style.backgroundColor = color;
    }
  };

  private handleFontChange = (fontFamily: string) => {
    this.wuFlowAction.changeFont(fontFamily);
  };

  private handleNodeColorChange = (color: string) => {
    this.wuFlowAction.changeNodeColor(color);
  };

  private handleInsertImage = (imageUrl: string) => {
    if (this.canvasRef) {
      const container = this.canvasRef.getBoundingClientRect();
      const x = container.width / 2;
      const y = container.height / 2;
      this.wuFlowAction.insertImageNode(x, y, imageUrl);
    }
  };

  private handleBorderColor = (color: string) => {
    this.wuFlowAction.changeBorderColor(color);
  };

  private handleBorderStyle = (style: string) => {
    this.wuFlowAction.changeBorderStyle(style);
  };

  private handleBorderWidth = (width: number) => {
    this.wuFlowAction.changeBorderWidth(width);
  };

  private handleToggleGrid = (show: boolean) => {
    this.showGrid.value = show;
    if (this.graph) {
      this.graph.setGridEnabled(show);
      this.graph.setGridVisible(show);
    }
  };

  private handleLayoutChange = (type: string) => {
    this.wuFlowAction.handleLayoutChange(type);
  };

  private handleNewFile = () => {
    if (this.graph) {
      this.graph.removeCells(this.graph.getChildCells(this.graph.getDefaultParent()));
    }
  };

  private handleOpenFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: Event) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target?.result as string);
            this.wuFlowAction?.loadGraphData(data);
          } catch (error) {
            ElMessage.error('文件格式错误');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  private handleSaveFile = () => {
    if (this.graph) {
      const data = this.wuFlowAction?.getXmlSerializer();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'flow.json';
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  private handleExportImage = () => {
    if (this.graph) {
      const canvas = document.createElement('canvas');
      const bounds = this.graph.getGraphBounds();
      const scale = 1;
      canvas.width = bounds.width * scale;
      canvas.height = bounds.height * scale;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(scale, scale);
        const svgString = this.wuFlowAction?.getGraphSvg();
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0);
          flowEventBus.emit('export-preview', canvas.toDataURL('image/png'));
        };
        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgString)));
      }
    }
  };

  private handleExportJson = () => {
    if (this.graph) {
      const data = this.wuFlowAction?.getXmlSerializer();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'flow.json';
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  private handleCut = () => {
    if (this.graph) {
      const cells = this.graph.getSelectionCells();
      if (cells?.length) {
        this.handleCopy();
        this.graph.removeCells(cells);
      }
    }
  };

  private handleCopy = () => {
    if (this.graph) {
      const cells = this.graph.getSelectionCells();
      if (cells?.length) {
        const encoder = new ModelXmlSerializer(this.graph.model);
        const cellsXml = encoder.encode(cells);
        navigator.clipboard.writeText(cellsXml);
      }
    }
  };

  private handlePaste = async () => {
    if (this.graph) {
      try {
        const text = await navigator.clipboard.readText();
        const decoder = new ModelXmlSerializer(this.graph.model);
        const cells = decoder.decode(text);
        if (cells?.length) {
          this.graph.importCells(cells);
        }
      } catch (error) {
        console.error('粘贴失败:', error);
      }
    }
  };

  private handleSelectAll = () => {
    if (this.graph) {
      const parent = this.graph.getDefaultParent();
      const children = this.graph.getChildVertices(parent);
      this.graph.setSelectionCells(children);
    }
  };

  private handleInvertSelect = () => {
    if (this.graph) {
      const parent = this.graph.getDefaultParent();
      const allCells = this.graph.getChildVertices(parent);
      const selectedCells = this.graph.getSelectionCells();
      const invertedCells = allCells.filter(cell => !selectedCells.includes(cell));
      this.graph.setSelectionCells(invertedCells);
    }
  };

  private handleCancelSelect = () => {
    if (this.graph) {
      this.graph.clearSelection();
    }
  };

  private handleZoomIn = () => {
    if (this.graph) {
      const scale = this.graph.view.scale;
      this.graph.zoomTo(scale * 1.2);
    }
  };

  private handleZoomOut = () => {
    if (this.graph) {
      const scale = this.graph.view.scale;
      this.graph.zoomTo(scale * 0.8);
    }
  };

  private handleToggleMinimap = (show: boolean) => {
    flowEventBus.emit('show-graph-outline', show);
  };

  private handleBackgroundColor = (color: string) => {
    if (this.canvasRef) {
      this.canvasRef.style.backgroundColor = color;
    }
  };

  private handleGridSize = (size: number) => {
    if (this.graph) {
      this.graph.gridSize = size;
      // 刷新网格显示
      const isGridVisible = this.showGrid.value;
      this.graph.setGridEnabled(isGridVisible);
      this.graph.setGridVisible(isGridVisible);
    }
  };

  private handleCanvasSize = (size: { width: number; height: number }) => {
    if (this.canvasRef) {
      this.canvasRef.style.width = `${size.width}px`;
      this.canvasRef.style.height = `${size.height}px`;
      // 通知图形需要重新布局
      this.graph?.fit();
    }
  };

  private handleHierarchicalLayout = () => {
    if (this.graph) {
      const layout = new HierarchicalLayout(this.graph);
      layout.execute(this.graph.getDefaultParent());
    }
  };

  private handleCircleLayout = () => {
    if (this.graph) {
      const layout = new CircleLayout(this.graph);
      layout.execute(this.graph.getDefaultParent());
    }
  };

  private handleOrganicLayout = () => {
    if (this.graph) {
      const layout = new FastOrganicLayout(this.graph);
      layout.execute(this.graph.getDefaultParent());
    }
  };

  private handleBringToFront = () => {
    if (this.graph) {
      const cells = this.graph.getSelectionCells();
      this.graph.orderCells(true, cells);
    }
  };

  private handleSendToBack = () => {
    if (this.graph) {
      const cells = this.graph.getSelectionCells();
      this.graph.orderCells(false, cells);
    }
  };

  // ... 其他事件处理方法
} 