import { ConnectionHandler, Graph } from "@maxgraph/core";

export class WuConnectionHandler extends ConnectionHandler {
    constructor(graph: Graph) {
        console.log("WuConnectionHandler constructor");
        super(graph);
    }
}