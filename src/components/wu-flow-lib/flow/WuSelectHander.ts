import { SelectionHandler, Graph, Cell, InternalMouseEvent } from "@maxgraph/core";

export class WuSelectHander extends SelectionHandler {
    constructor(graph: Graph) {
        console.log("WuSelectHander constructor");
        super(graph);
    }

    selectCellForEvent(cell: Cell, me: InternalMouseEvent): Cell {
        console.log("WuSelectHander selectCellForEvent");
        return cell;
    }

}