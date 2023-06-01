<template>
  <div class="my-process-designer__container">
    <div
      class="my-process-designer__canvas"
      ref="bpmnCanvas"
      id="bpmnCanvas"
      style="width: 1680px; height: 800px"
    ></div>
  </div>
</template>

<script setup lang="ts" name="excel">
import BpmnModeler from 'bpmn-js/lib/Modeler'
// 翻译方法
import customTranslate from '@/components/bpmnProcessDesigner/package/designer/plugins/translate/customTranslate'
import translationsCN from '@/components/bpmnProcessDesigner/package/designer/plugins/translate/zh'
let bpmnModeler: any = null

const additionalModules = computed(() => {
  const Modules: any[] = []
  // 翻译模块
  const TranslateModule = {
    translate: ['value', customTranslate(translationsCN)]
  }
  Modules.push(TranslateModule)
  return Modules
})
const initBpmn = () => {
  let data = document.getElementById('bpmnCanvas')
  bpmnModeler = new BpmnModeler({
    container: data,
    keyboard: { bindTo: document },
    additionalModules: additionalModules.value
  })
  bpmnModeler.createDiagram(() => {
    bpmnModeler.get('canvas').zoom('fit-viewport')
  })
}
onMounted(() => {
  initBpmn()
})
</script>

<style last="scss" scoped></style>
