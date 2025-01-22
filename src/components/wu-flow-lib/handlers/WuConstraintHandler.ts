import { ConstraintHandler, Graph, mathUtils } from '@maxgraph/core';

export class WuConstraintHandler extends ConstraintHandler {
    intersects(icon, point, source, existingEdge) {
        return !source || existingEdge || mathUtils.intersects(icon.bounds, point);
      }
}
