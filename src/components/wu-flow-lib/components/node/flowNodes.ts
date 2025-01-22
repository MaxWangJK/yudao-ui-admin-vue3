import { FlowIcons } from '../icons';

interface FlowNode {
  type: string;
  label: string;
  size?: [number, number] | null;
  icon: string;
  backgroundColor?: string;
  style?: any;
}

interface NodeCategory {
  title: string;
  items: FlowNode[];
}

const flowCategories: NodeCategory[] = [
  {
    title: '基础流程',
    items: [
      {
        type: 'Start',
        label: '开始',
        icon: 'Start',
        size: [50, 50],
        backgroundColor: '#e8f5e9',
        style: {
          shape: 'ellipse',
          fillColor: '#e8f5e9',
          strokeColor: '#4caf50',
          strokeWidth: 2
        }
      },
      {
        type: 'End',
        label: '结束',
        icon: 'End',
        size: [50, 50],
        backgroundColor: '#ffebee',
        style: {
          shape: 'end',
          fillColor: '#ffebee',
          strokeColor: '#f44336',
          strokeWidth: 2
        }
      },
      {
        type: 'Process',
        label: '处理',
        icon: 'Process',
        backgroundColor: '#e3f2fd',
        style: {
          shape: 'rectangle',
          fillColor: '#e3f2fd',
          strokeColor: '#2196f3',
          strokeWidth: 1
        }
      },
      {
        type: 'Decision',
        label: '判断',
        icon: 'Decision',
        backgroundColor: '#fff3e0',
        style: {
          shape: 'rhombus',
          fillColor: '#fff3e0',
          strokeColor: '#ff9800',
          strokeWidth: 1
        }
      },
      {
        type: 'Note',
        label: '备注',
        icon: 'Note',
        size: [120, 80],
        backgroundColor: '#fff9c4',
        style: {
          shape: 'note',
          fillColor: '#fff9c4',
          strokeColor: '#ffd54f',
          strokeWidth: 1,
          shadow: true,
          rounded: true,
          html: 1,
          whiteSpace: 'wrap',
          verticalAlign: 'top',
          align: 'left',
          spacingTop: 5,
          spacingLeft: 5
        }
      },
      {
        type: 'Text',
        label: '文字',
        icon: 'Text',
        size: [100, 40],
        backgroundColor: 'transparent',
        style: {
          shape: 'text',
          strokeColor: 'none',
          fillColor: 'none',
          fontColor: '#333333',
          fontSize: 14,
          fontFamily: 'Arial',
          align: 'center',
          verticalAlign: 'middle',
          html: 1,
          whiteSpace: 'wrap',
          editable: true,
          autosize: true
        }
      }
    ]
  },
  {
    title: '基础形状',
    items: [
      {
        type: 'Rectangle',
        label: '矩形',
        icon: 'Rectangle',
        style: {
          shape: 'rectangle',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Ellipse',
        label: '圆形',
        icon: 'Ellipse',
        style: {
          shape: 'ellipse',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Rhombus',
        label: '菱形',
        icon: 'Rhombus',
        style: {
          shape: 'rhombus',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Triangle',
        label: '三角形',
        icon: 'Triangle',
        style: {
          shape: 'triangle',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Hexagon',
        label: '六边形',
        icon: 'Hexagon',
        style: {
          shape: 'hexagon',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Star',
        label: '五角星',
        icon: 'Star',
        style: {
          shape: 'star',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    title: 'UML图形',
    items: [
      {
        type: 'Class',
        label: '类',
        icon: 'ClassIcon',
        style: {
          shape: 'umlClass',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          verticalAlign: 'top',
          align: 'left',
          html: 1,
          whiteSpace: 'wrap',
          value: `<div style="padding: 8px">
            <div style="border-bottom: 1px solid #333; font-weight: bold">类名</div>
            <div style="border-bottom: 1px solid #333">+ 属性1: 类型</div>
            <div>+ 方法1(): 返回类型</div>
          </div>`
        }
      },
      {
        type: 'Interface',
        label: '接口',
        icon: 'InterfaceIcon',
        style: {
          shape: 'umlInterface',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          dashed: true,
          verticalAlign: 'top',
          align: 'left',
          html: 1,
          whiteSpace: 'wrap',
          value: `<div style="padding: 8px">
            <div style="border-bottom: 1px solid #333; font-style: italic"><<interface>></div>
            <div style="border-bottom: 1px solid #333; font-weight: bold">接口名</div>
            <div>+ 方法1(): 返回类型</div>
          </div>`
        }
      },
      {
        type: 'Package',
        label: '包',
        icon: 'PackageIcon',
        style: {
          shape: 'package',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          verticalAlign: 'top',
          align: 'left',
          html: 1,
          whiteSpace: 'wrap'
        }
      },
      {
        type: 'Component',
        label: '组件',
        icon: 'ComponentIcon',
        style: {
          shape: 'component',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          html: 1,
          whiteSpace: 'wrap',
          value: `<div style="padding: 8px">
            <div style="font-style: italic"><<component>></div>
            <div style="font-weight: bold">组件名</div>
          </div>`
        }
      },
      {
        type: 'Aggregation',
        label: '聚合',
        icon: 'AggregationIcon',
        style: {
          shape: 'rhombus',
          fillColor: '#ffffff',
          strokeColor: '#333333'
        }
      },
      {
        type: 'Composition',
        label: '组合',
        icon: 'CompositionIcon',
        style: {
          shape: 'rhombus',
          fillColor: '#333333',
          strokeColor: '#333333'
        }
      }
    ]
  },
  {
    title: '泳道',
    items: [
      {
        type: 'VSwimlane',
        label: '垂直泳道',
        icon: 'VSwimlane',
        size: [200, 400],
        backgroundColor: '#f5f5f5',
        style: {
          shape: 'swimlane',
          vertical: true, // 垂直泳道（设置为 false 则为水平泳道）
          fillColor: '#f5f5f5',
          strokeColor: '#bdbdbd',
          startSize: 40,
          horizontal: false,
          separatorColor: '#bdbdbd',
          fontColor: '#333333',
          fontSize: 14,
          fontFamily: 'Arial',
          align: 'center',
          verticalAlign: 'middle'
        }
      },
      {
        type: 'HSwimlane',
        label: '水平泳道',
        icon: 'HSwimlane',
        size: [400, 200],
        backgroundColor: '#f5f5f5',
        style: {
          shape: 'swimlane',
          vertical: false, // 垂直泳道（设置为 false 则为水平泳道）
          fillColor: '#f5f5f5',
          strokeColor: '#bdbdbd',
          startSize: 40,
          horizontal: true,
          separatorColor: '#bdbdbd',
          fontColor: '#333333',
          fontSize: 14,
          fontFamily: 'Arial',
          align: 'center',
          verticalAlign: 'middle'
        }
      }
    ]
  },
  {
    title: '表格组件',
    items: [
      {
        type: 'Table',
        label: '表格',
        icon: 'TableIcon',
        size: [300, 200],
        backgroundColor: '#ffffff',
        style: {
          fillColor: '#ffffff',
          strokeColor: '#333333',
          strokeWidth: 1,
          html: 1,
          whiteSpace: 'wrap',
          verticalAlign: 'top',
          align: 'left',
          value: `
            <table style="width:100%; border-collapse: collapse; font-size: 12px;">
              <thead>
                <tr>
                  <th style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">列1</th>
                  <th style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">列2</th>
                  <th style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">列3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="border: 1px solid #333; padding: 4px;">数据1</td>
                  <td style="border: 1px solid #333; padding: 4px;">数据2</td>
                  <td style="border: 1px solid #333; padding: 4px;">数据3</td>
                </tr>
                <tr>
                  <td style="border: 1px solid #333; padding: 4px;">数据4</td>
                  <td style="border: 1px solid #333; padding: 4px;">数据5</td>
                  <td style="border: 1px solid #333; padding: 4px;">数据6</td>
                </tr>
              </tbody>
            </table>
          `,
          editable: true,
          resizable: true,
          autosize: true,
          tableConfig: {
            columns: [
              { title: '列1', key: 'col1', width: 100 },
              { title: '列2', key: 'col2', width: 100 },
              { title: '列3', key: 'col3', width: 100 }
            ],
            data: [
              { col1: '数据1', col2: '数据2', col3: '数据3' },
              { col1: '数据4', col2: '数据5', col3: '数据6' }
            ]
          }
        }
      },
      {
        type: 'SimpleTable',
        label: '简单表格',
        icon: 'SimpleTableIcon',
        size: [200, 120],
        backgroundColor: '#ffffff',
        style: {
          shape: 'table',
          fillColor: '#ffffff',
          strokeColor: '#333333',
          strokeWidth: 1,
          html: 1,
          whiteSpace: 'wrap',
          verticalAlign: 'top',
          align: 'left',
          value: `
            <table style="width:100%; border-collapse: collapse; font-size: 12px;">
              <tr>
                <td style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">名称</td>
                <td style="border: 1px solid #333; padding: 4px;">内容</td>
              </tr>
              <tr>
                <td style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">说明</td>
                <td style="border: 1px solid #333; padding: 4px;">描述</td>
              </tr>
            </table>
          `,
          editable: true,
          resizable: true,
          autosize: true,
          tableConfig: {
            columns: [
              { title: '名称', key: 'name', width: 80 },
              { title: '内容', key: 'content', width: 120 }
            ],
            data: [
              { name: '名称', content: '内容' },
              { name: '说明', content: '描述' }
            ]
          }
        }
      }
    ]
  }
];

export default {
  categories: flowCategories
}; 