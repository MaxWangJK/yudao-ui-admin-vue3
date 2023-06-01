<template>
  <div>
    <el-button @click="setDataSource">绑定数据源</el-button>
    <div id="ssDesigner" style="height: 700px; width: 100%; text-align: left"></div>
  </div>
</template>

<script lang="ts">
import '@grapecity/spread-sheets/styles/gc.spread.sheets.excel2013white.css'
import '@grapecity/spread-sheets-designer/styles/gc.spread.sheets.designer.min.css'
import '@grapecity/spread-sheets-shapes'
import '@grapecity/spread-sheets-pivot-addon'
import '@grapecity/spread-sheets-tablesheet'
import GC from '@grapecity/spread-sheets'
import '@grapecity/spread-sheets-resources-zh'
GC.Spread.Common.CultureManager.culture('zh-cn')
import '@grapecity/spread-sheets-designer-resources-cn'
import '@grapecity/spread-sheets-designer'

export default {
  name: 'Designer',
  props: {},
  setup() {
    let designer: any
    let spreadDom
    let spread
    const setDataSource = () => {
      alert('oo')
    }
    onMounted(() => {
      designer = new GC.Spread.Sheets.Designer.Designer(document.getElementById('ssDesigner'))
      spreadDom = designer.getWorkbook().getHost()
      spread = GC.Spread.Sheets.findControl(spreadDom)
    })

    return {
      designer,
      spread,
      setDataSource
    }
  }
}
</script>

<style scoped></style>
