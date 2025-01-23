import { App } from 'vue'
import SplitPane from './components/SplitPane.vue'
import FlowAccordion from './components/panel/FlowAccordion.vue'
import Accordion from './components/Accordion.vue'
import FlowCanvas from './components/canvas/FlowCanvas.vue'
import FlowToolbar from './components/menu/FlowToolbar.vue'
import { WuFlowAction } from './utils/flow-utils'

// 导出单个组件
export { SplitPane, FlowAccordion, Accordion, FlowCanvas, FlowToolbar, WuFlowAction }

// 导出插件安装函数
export default {
  install: (app: App) => {
    app.component('WuSplitPane', SplitPane)
    app.component('WuFlowAccordion', FlowAccordion)
    app.component('WuAccordion', Accordion)
    app.component('WuFlowCanvas', FlowCanvas)
    app.component('WuFlowToolbar', FlowToolbar)
  }
} 