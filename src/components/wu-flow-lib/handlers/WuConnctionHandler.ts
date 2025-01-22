import { ConnectionHandler, CellState ,Graph} from '@maxgraph/core';

export class WuConnctionHandler extends ConnectionHandler {
    // constructor(graph: Graph, options: any) {
    //     super(graph, options);
    // }
    isConnectableCell(cell) {
        return false;
      }
  
      /*
       * Special case: Snaps source of new connections to fixed points
       * Without a connect preview in connectionHandler.createEdgeState mouseMove
       * and getSourcePerimeterPoint should be overriden by setting sourceConstraint
       * sourceConstraint to null in mouseMove and updating it and returning the
       * nearest point (cp) in getSourcePerimeterPoint (see below)
       */
      updateEdgeState(pt, constraint) {
        if (pt != null && this.previous != null) {
          const constraints = this.graph.getAllConnectionConstraints(this.previous, true) ;// .getAllConnectionConstraints(this.previous);
          let nearestConstraint = null;
          let dist = null;
          for (let i = 0; i < constraints.length; i++) {
            const cp = this.graph.getConnectionPoint(this.previous, constraints[i]);
            if (cp != null) {
              const tmp = (cp.x - pt.x) * (cp.x - pt.x) + (cp.y - pt.y) * (cp.y - pt.y);
              if (dist == null || tmp < dist) {
                nearestConstraint = constraints[i];
                dist = tmp;
              }
            }
          }
          if (nearestConstraint != null) {
            this.sourceConstraint = nearestConstraint;
          }
  
          // In case the edge style must be changed during the preview:
          // this.edgeState.style.edgeStyle = 'orthogonalEdgeStyle';
          // And to use the new edge style in the new edge inserted into the graph,
          // update the cell style as follows:
          // this.edgeState.cell.style = utils.setStyle(this.edgeState.cell.style, 'edgeStyle', this.edgeState.style.edgeStyle);
        }
        return super.updateEdgeState(pt, constraint);
      }
      createEdgeState(me) {
        // Connect preview
        const edge = this.graph.createEdge(null, null, null, null, null, {
          edgeStyle: 'orthogonalEdgeStyle'
        });
        return new CellState(this.graph.view, edge, this.graph.getCellStyle(edge));
      }

}