import { Graph, EditorToolbar } from "mxgraph/javascript/mxClient";

export class flowToolsBars {
    constructor(graph: Graph) {
        new EditorToolbar(graph.container, graph.editor);
    }
}