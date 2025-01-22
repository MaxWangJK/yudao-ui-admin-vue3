import {
    Graph, HierarchicalLayout, Outline, InternalEvent,
    GraphDataModel, ModelXmlSerializer, CircleLayout, FastOrganicLayout,
    StackLayout, ParallelEdgeLayout, PartitionLayout, ConstraintHandler, getDefaultPlugins, CellStyle,Cell,
    SelectionCellsHandler, SelectionHandler, GraphPluginConstructor, CellState, ConnectionHandler
} from "@maxgraph/core";
import { CustomRubberBandHandler } from "../flow/CustomRubberBandHandler";
import { WuCustomGraph } from "../flow/WuCustomGraph";
import { MyCustomPopupMenuHandler } from "../flow/MyCustomPopupMenuHandler";
import { WuSelectHander } from "../flow/WuSelectHander";
import { ShapeRegister } from './shape-register';
import { WuConnctionHandler } from "../handlers/WuConnctionHandler";

export class WuFlowAction {
    private graph: WuCustomGraph;
    private canvasRef: HTMLElement;
    private static shapesRegistered = false;  // 添加静态标志

    constructor(container: HTMLElement, graphOutlineRef: HTMLElement) {
        this.canvasRef = container;
        // 只在第一次时注册自定义形状
        if (!WuFlowAction.shapesRegistered) {
            ShapeRegister.registerCustomShapes();
            WuFlowAction.shapesRegistered = true;
        }
        this.init(container, graphOutlineRef)
    }
    init(container: HTMLElement, graphOutlineRef: HTMLElement) {
        //  
        const plugins: GraphPluginConstructor[] = [...getDefaultPlugins(),MyCustomPopupMenuHandler,CustomRubberBandHandler,WuSelectHander,SelectionCellsHandler,SelectionHandler];
        if (container) {
            InternalEvent.disableContextMenu(container);
            const flowCanvasData = sessionStorage.getItem("flow-canvas-data");
            if (flowCanvasData) {
                const model = new GraphDataModel();
                const serializer = new ModelXmlSerializer(model);
                serializer.import(flowCanvasData);
                this.graph = new WuCustomGraph(container, model, plugins);
            } else {
                this.graph = new WuCustomGraph(container, undefined, plugins);
            }
            // 启用基本功能
            this.graph.setEnabled(true);
            // 启用连接功能
            this.graph.setConnectable(true);
            // 启用多选功能
            this.graph.allowLoops = true;
            // 允许从任意点开始连接
            // 允许悬浮显示连接点
            // 允许创建目标连接
            
            // 允许连接到空白处创建新节点
            this.graph.setAllowDanglingEdges(true);
            // 设置默认边样式
            this.graph.getStylesheet().getDefaultEdgeStyle().edgeStyle = 'orthogonalEdgeStyle';
            this.graph.getStylesheet().getDefaultEdgeStyle().rounded = true;
            this.graph.getStylesheet().getDefaultEdgeStyle().strokeColor = "#5b8ffa";
            this.graph.getStylesheet().getDefaultEdgeStyle().strokeWidth = 2;
            this.graph.setMultigraph(true);
            this.graph.setDropEnabled(true);
            // 启用选择功能
            this.graph.setPanning(true); // 暂时禁用平移，防止与橡皮筋选择冲突
            this.graph.swimlaneSelectionEnabled = true;

            const outline = new Outline(this.graph, graphOutlineRef);
            outline.border = 1;
            outline.enabled = true;
            if (graphOutlineRef) {
                graphOutlineRef.style.right = "10px";
                graphOutlineRef.style.top = "10px";
            }
        }
        this.graph.setDropEnabled(true);
        this.graph.addListener(InternalEvent.CELL_CONNECTED, (sender, event: InternalEvent) => {
            console.log("WuFlowAction sender", sender, event);
        });
    }


    handleLayoutChange(type: string) {
        const parent = this.graph.getDefaultParent()
        this.graph.model.beginUpdate()
        try {
            let layout
            switch (type) {
                case 'hierarchical':
                    layout = new HierarchicalLayout(this.graph)
                    layout.orientation = 'north'
                    layout.interHierarchySpacing = 30
                    break
                case 'circle':
                    layout = new CircleLayout(this.graph, 3)
                    break
                case 'organic':
                    layout = new FastOrganicLayout(this.graph)
                    break
                case 'stack':
                    layout = new StackLayout(this.graph)
                    break
                case 'parallel':
                    layout = new ParallelEdgeLayout(this.graph)
                    break
                case 'partition':
                    layout = new PartitionLayout(this.graph, true, 100, 120)
                    break
                default:
                    layout = new HierarchicalLayout(this.graph)
            }
            layout.execute(parent)

        } catch (error) {

        } finally {
            this.graph.model.endUpdate()
        }
    }
    changeFont(fontFamily: string) {
        if (!this.graph) return
        const cells = this.graph.getSelectionCells()
        if (cells?.length) {
            this.graph.model.beginUpdate()
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const style = { ...cell.getStyle() }
                        style.fontFamily = fontFamily
                        this.graph.setCellStyle(style, [cell])
                    }
                })
            } finally {
                this.graph.model.endUpdate()
            }
        }
    }
    getDefaultEdgeStyle() {
        return this.graph.getStylesheet().getDefaultEdgeStyle()
    }
    getXmlSerializer() {
        const model = this.graph.getDataModel()
        const serializer = new ModelXmlSerializer(model)
        return serializer.export()
    }

    getGraphSvg() {
        return this.graph.getGraphSvg()
    }
    insertVertex(event: DragEvent) {
        const jsonStr = event.dataTransfer?.getData("application/json");
        if (jsonStr && this.graph) {
            const item = JSON.parse(jsonStr);
            const rect = this.canvasRef.getBoundingClientRect();
            if (rect) {
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
                this.graph.batchUpdate(() => {
                    const parent = this.graph.getDefaultParent();
                    // 获取节点尺寸，如果未定义则使用默认值
                    console.log('item',  item );
                    const size = item?.size || [100, 50];
                    let style: CellStyle = {
                        fillColor: item.backgroundColor || "orange",
                        shape: item.shape ||item.style.shape || "ellipse",
                        verticalAlign: "middle",
                        verticalLabelPosition: "middle",
                        editable: true,
                        movable: true,
                        resizable: true,
                    };
                    if (item.style) {
                        style = {
                            ...item.style, editable: true,
                            movable: true,
                            resizable: true,
                            connectable: true,
                        }
                    }

                    const vertex = this.graph.insertVertex({
                        parent,
                position: [x, y],
                        size: size,
                        style: style,
                        value: item.label,
                    });
                    vertex.connectable = true
                });
            }
        }
    }

    getGraph() {
        return this.graph;
    }

    addAnimation(cell: CellState) {
        const state = this.graph.view.getState(cell.cell);
        state?.shape?.node.getElementsByTagName('path')[0].removeAttribute('visibility');
        state?.shape?.node.getElementsByTagName('path')[0].setAttribute('stroke-width', '6');
        state?.shape?.node.getElementsByTagName('path')[0].setAttribute('stroke', 'lightGray');
        state?.shape?.node.getElementsByTagName('path')[1].setAttribute('class', 'flow');
    }

    changeNodeColor(color: string) {
        if (!this.graph) return;
        const cells = this.graph.getSelectionCells();
        if (cells?.length) {
            this.graph.model.beginUpdate();
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const style = { ...cell.getStyle() };
                        style.fillColor = color;
                        this.graph.setCellStyle(style, [cell]);
                    }
                });
            } finally {
                this.graph.model.endUpdate();
            }
        }
    }

    updateSelectedNodeStyle(styleProps: any) {
        const graph = this.getGraph();
        const cell = graph.getSelectionCell();
        if (cell) {
            const style = cell.getStyle();
            const newStyle = { ...cell.getStyle(), ...styleProps };
            graph.setCellStyle(newStyle, [cell]);
        }
    }

    updateTextStyle(styleProps: any) {
        if (!this.graph) return;
        console.log("updateTextStyle1", styleProps);
        const cells = this.graph.getSelectionCells();
        if (cells?.length) {
            this.graph.model.beginUpdate();
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const style = { ...cell.getStyle() };
                        // 只更新变化的属性
                        Object.entries(styleProps).forEach(([key, value]) => {
                            if (style[key] !== value) {
                                style[key] = value;
                            }
                        });
                        this.graph.setCellStyle(style, [cell]);
                    }
                });
            } finally {
                this.graph.model.endUpdate();
            }
        }
    }

    getSelectedNodeStyle() {
        if (!this.graph) return null;
        const cell = this.graph.getSelectionCell();
        if (cell?.isVertex()) {
            const style = cell.getStyle();
            return {
                fontFamily: style.fontFamily || 'Arial',
                fontSize: style.fontSize || 14,
                fontColor: style.fontColor || '#000000',
                fontWeight: style['font-weight'] || 'normal',
                textDecoration: style['text-decoration'] || 'none'
            };
        }
        return null;
    }

    insertImageNode(x: number, y: number, imageUrl: string) {
        const graph = this.getGraph();
        if (graph) {
            const parent = graph.getDefaultParent();
            graph.model.beginUpdate();
            try {
                const vertex = graph.insertVertex(
                    parent,
                    null,
                    '',
                    x - 50,  // 居中显示
                    y - 50,
                    100,     // 默认宽度
                    100,     // 默认高度
                    {
                        shape: 'image',
                        image: imageUrl,
                        imageAlign: 'center',
                        verticalAlign: 'middle',
                        resizable: true
                    }
                );
                graph.setSelectionCell(vertex);
            } finally {
                graph.model.endUpdate();
            }
        }
    }

    changeBorderColor(color: string) {
        if (!this.graph) return;
        const cells = this.graph.getSelectionCells();
        if (cells?.length) {
            this.graph.model.beginUpdate();
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const style = { ...cell.getStyle() };
                        style.strokeColor = color;
                        this.graph.setCellStyle(style, [cell]);
                    }
                });
            } finally {
                this.graph.model.endUpdate();
            }
        }
    }

    changeBorderStyle(style: string) {
        if (!this.graph) return;
        const cells = this.graph.getSelectionCells();
        if (cells?.length) {
            this.graph.model.beginUpdate();
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const cellStyle = { ...cell.getStyle() };
                        cellStyle.dashed = style === 'dashed';
                        // cellStyle.dotted = style === 'dotted';
                        this.graph.setCellStyle(cellStyle, [cell]);
                    }
                });
            } finally {
                this.graph.model.endUpdate();
            }
        }
    }

    changeBorderWidth(width: number) {
        if (!this.graph) return;
        const cells = this.graph.getSelectionCells();
        if (cells?.length) {
            this.graph.model.beginUpdate();
            try {
                cells.forEach(cell => {
                    if (cell.isVertex()) {
                        const style = { ...cell.getStyle() };
                        style.strokeWidth = width;
                        this.graph.setCellStyle(style, [cell]);
                    }
                });
            } finally {
                this.graph.model.endUpdate();
            }
        }
    }

    loadGraphData(data: any) {
        if (!this.graph) return;
        this.graph.model.beginUpdate();
        this.graph.model.import(data);
        this.graph.model.endUpdate();
    }
}