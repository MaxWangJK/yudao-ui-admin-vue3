import { MaxPopupMenu, Cell, Graph } from '@maxgraph/core';
import { flowEventBus } from '../events';

export class CustomPopupMenuHandler extends MaxPopupMenu {


  protected addPopupMenuItems(menu: HTMLElement, cell: Cell, evt: MouseEvent): void {
    if (cell && cell.isVertex()) {
      // 删除选项
      const deleteItem = document.createElement('div');
      deleteItem.className = 'menu-item';
      deleteItem.innerHTML = '删除';
      deleteItem.onclick = () => {
        flowEventBus.emit('delete');
        this.hideMenu();
      };
      menu.appendChild(deleteItem);

      // 复制选项
      const copyItem = document.createElement('div');
      copyItem.className = 'menu-item';
      copyItem.innerHTML = '复制';
      copyItem.onclick = () => {
        const graph = this.getGraph();
        if (graph) {
          const clone = graph.cloneCells([cell])[0];
          const geo = clone.getGeometry();
          geo.x += 50;
          geo.y += 50;
          graph.addCell(clone);
        }
        this.hideMenu();
      };
      menu.appendChild(copyItem);
    }
  }

  protected createMenu(): HTMLElement {
    const menu = document.createElement('div');
    menu.className = 'graph-context-menu';
    return menu;
  }
} 