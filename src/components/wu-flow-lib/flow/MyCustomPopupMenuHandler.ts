import { Graph, PopupMenuHandler } from "@maxgraph/core";
import { MenuIcons } from '../constants/menuIcons';

export class MyCustomPopupMenuHandler extends PopupMenuHandler {
  constructor(graph: Graph) {
    super(graph);
    // Configures automatic expand on mouseover
    this.autoExpand = true; // TODO autoExpand is not working

    this.factoryMethod = (menu, cell, evt) => {
      // 只对节点显示菜单
      if (cell && cell.isVertex()) {
        menu.addItem('删除节点', null, () => {
          this.graph.removeCells([cell]);
        }, null, MenuIcons.delete);

        menu.addItem('复制节点', null, () => {
          const clone = this.graph.cloneCells([cell])[0];
          const geo = clone.getGeometry();
          geo.x += 50;
          geo.y += 50;
          this.graph.addCell(clone, this.graph.getDefaultParent(), null, null, null);
        }, null, MenuIcons.copy);

        menu.addSeparator();

        // 层级操作
        const layerSubmenu = menu.addItem('层级操作', null, null, null, MenuIcons.layers);
        menu.addItem('置于顶层', null, () => {
          this.graph.moveCells([cell], 0, 0, true); // true 表示置于顶层
        }, layerSubmenu, MenuIcons.moveUp);
        menu.addItem('置于底层', null, () => {
          this.graph.moveCells([cell], 0, 0, false); // false 表示置于底层
        }, layerSubmenu, MenuIcons.moveDown);
        menu.addItem('上移一层', null, () => {
          this.graph.orderCells(true, [cell]); // true 表示下移一层
        }, layerSubmenu, MenuIcons.moveUp);
        menu.addItem('下移一层', null, () => {
          this.graph.orderCells(false, [cell]); // true 表示下移一层
        }, layerSubmenu, MenuIcons.moveDown);

        menu.addSeparator();

        // 组合操作
        const groupSubmenu = menu.addItem('组合操作', null, null, null, MenuIcons.group);
        menu.addItem('组合', null, () => {
          const cells = this.graph.getSelectionCells();
          if (cells.length > 1) {
            this.graph.groupCells(null, 0, cells);
          }
        }, groupSubmenu, MenuIcons.group);
        menu.addItem('解除组合', null, () => {
          const cells = this.graph.getSelectionCells();
          this.graph.ungroupCells(cells);
        }, groupSubmenu, MenuIcons.ungroup);

        menu.addSeparator();

        // 锁定操作
        // menu.addItem(cell.getAttribute('locked') ? '解除锁定' : '锁定', null, () => {
        //   this.graph.toggleCellStyles('locked', true, [cell]);
        // }, null, cell.getAttribute('locked') ? '🔓' : '🔒');

        // 权限操作
        const permissionSubmenu = menu.addItem('权限设置', null, null, null, MenuIcons.lock);
        menu.addItem('只读', null, () => {
          cell.setAttribute('permission', 'readonly');
        }, permissionSubmenu, MenuIcons.lock);
        menu.addItem('可编辑', null, () => {
          cell.setAttribute('permission', 'editable');
        }, permissionSubmenu, MenuIcons.permission);
        menu.addItem('完全控制', null, () => {
          cell.setAttribute('permission', 'full');
        }, permissionSubmenu, MenuIcons.permission);

        menu.addSeparator();

        // 编辑操作
        const editSubmenu = menu.addItem('编辑', null, null, null, MenuIcons.edit);
        menu.addItem('修改文本', null, () => {
          // 触发文本编辑
          this.graph.startEditingAtCell(cell);
        }, editSubmenu, MenuIcons.edit);

        menu.addItem('修改颜色', null, () => {
          // 这里可以触发颜色选择事件
          console.log('修改颜色');
        }, editSubmenu, MenuIcons.color);

        // 在现有菜单项中添加插入图片选项
        menu.addItem('插入图片', null, () => {
          // 创建一个隐藏的文件输入框
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.style.display = 'none';
          document.body.appendChild(input);

          input.onchange = (e: Event) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (event) => {
                const imageUrl = event.target?.result as string;
                // 在当前位置插入图片
                const geo = cell.getGeometry().clone();
                const imageCell = this.graph.insertVertex(
                  this.graph.getDefaultParent(),
                  null,
                  '',
                  geo.x + 50,
                  geo.y + 50,
                  100,  // 默认宽度
                  100,  // 默认高度
                  {
                    shape: 'image',
                    image: imageUrl,
                    imageAlign: 'center',
                    imageVerticalAlign: 'middle',
                    resizable: true
                  }
                );
                this.graph.setSelectionCell(imageCell);
              };
              reader.readAsDataURL(file);
            }
            document.body.removeChild(input);
          };

          input.click();
        }, null, MenuIcons.image);
      }
    };
  }

  // 重写创建菜单项的方法来添加自定义样式
  protected createMenuItem(title: string, image: string | null, funct: (() => void) | null, parent: any, icon?: string): HTMLElement {
    const item = document.createElement('div');
    item.className = 'custom-menu-item';

    if (icon) {
      const iconSpan = document.createElement('span');
      iconSpan.className = 'menu-icon';
      iconSpan.innerHTML = icon;
      item.appendChild(iconSpan);
    }

    const labelSpan = document.createElement('span');
    labelSpan.className = 'menu-label';
    labelSpan.textContent = title;
    item.appendChild(labelSpan);

    if (parent) {
      item.classList.add('has-submenu');
    }

    if (funct) {
      item.onclick = funct;
    }

    return item;
  }
}