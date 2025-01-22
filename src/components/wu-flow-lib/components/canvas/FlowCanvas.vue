<template>
  <div class="flow-canvas-wrapper">
    <div class="flow-canvas" ref="canvasRef" @dragover="handleDragOver" @drop="handleDrop"
      :class="{ 'show-grid': showGrid }">
    </div>

    <div ref="graphOutlineRef" v-if="showGraphOutline" class="graph-outline" @mousedown="onMouseDown">
      <div class="title-bar">
        <span>缩略图</span>
        <button @click="closeGraphOutline" class="close-button">×</button>
      </div>
    </div>

    <TextEditToolbar :visible="showTextToolbar" :position="toolbarPosition" :currentStyle="currentNodeStyle" />

    <TableEditor 
      :visible="showTableEditor"
      @update:visible="showTableEditor = $event"
      :initial-data="currentTableConfig"
      @confirm="handleTableUpdate"
    />

    <ExportPreview
      v-model:visible="showExportPreview"
      :image-url="exportImageUrl"
      @confirm="handleExportConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { Graph } from "@maxgraph/core";
import { flowEventBus } from "../../events";
import { WuFlowAction } from "../../utils/flow-utils";
import { CanvasEventHandler } from "../../handlers/CanvasEventHandler";
import TextEditToolbar from '../menu/TextEditToolbar.vue';
import TableEditor from '../property/TableEditor.vue';
import ExportPreview from '../property/ExportPreview.vue';
import { ElMessage } from 'element-plus';

interface FlowNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  icon: string;
}

const showGraphOutline = ref(true);
let isDragging = false;
let offsetX = ref(0);
let offsetY = ref(0);
let wuFlowAction: WuFlowAction | null = null;
const canvasRef = ref<HTMLElement>();
const graphOutlineRef = ref<HTMLElement>();
let graph: Graph | null = null;

// 添加网格显示状态
const showGrid = ref(true);

// 在 script setup 顶部其他 ref 变量附近添加
const showTextToolbar = ref(false);
const toolbarPosition = ref<{ left: string; top: string }>({ top: '0px', left: '0px' });
const currentNodeStyle = ref({
  fontFamily: 'Arial',
  fontSize: 14,
  fontColor: '#000000',
  fontWeight: 'normal',
  textDecoration: 'none'
});

const onMouseMove = (event: MouseEvent) => {
  if (isDragging && graphOutlineRef.value) {
    graphOutlineRef.value.style.left = `${event.clientX - offsetX.value}px`;
    graphOutlineRef.value.style.top = `${event.clientY - offsetY.value}px`;
  }
};

const onMouseDown = (event: MouseEvent) => {
  if (graphOutlineRef.value) {
    isDragging = true;
    offsetX.value = event.clientX - graphOutlineRef.value.offsetLeft;
    offsetY.value = event.clientY - graphOutlineRef.value.offsetTop;
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }
};

const onMouseUp = () => {
  isDragging = false;
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseup", onMouseUp);
};

const closeGraphOutline = () => {
  showGraphOutline.value = false;
};

let eventHandler: CanvasEventHandler;

onMounted(() => {
  initFlowCanvas();
  eventHandler = new CanvasEventHandler(wuFlowAction, graph, canvasRef.value);
});

onUnmounted(() => {
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseup", onMouseUp);
  eventHandler?.destroy();
});

const initFlowCanvas = () => {
  wuFlowAction = new WuFlowAction(canvasRef.value, graphOutlineRef.value);
  graph = wuFlowAction.getGraph();
};

const handleDragOver = (event: DragEvent) => {
  event.preventDefault();
};

const handleDrop = (event: DragEvent) => {
  event.preventDefault();
  wuFlowAction?.insertVertex(event);
};

const showTableEditor = ref(false);
const currentTableConfig = ref(null);
const currentTableCell = ref(null);

// 监听表格编辑事件
flowEventBus.on('edit-table', ({ cell, config }) => {
  currentTableCell.value = cell;
  currentTableConfig.value = config;
  showTableEditor.value = true;
});

// 处理表格更新
const handleTableUpdate = ({ html, config }) => {
  if (currentTableCell.value) {
    flowEventBus.emit('table-updated', {
      cell: currentTableCell.value,
      html,
      config
    });
  }
};

const showExportPreview = ref(false);
const exportImageUrl = ref('');

const handleExportConfirm = (imageUrl: string) => {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = 'flow.png';
  link.click();
  ElMessage({
    message: '图片已开始下载',
    type: 'success',
    duration: 2000
  });
};

defineOptions({
  name: 'FlowCanvas'
});
</script>

<style>
@import '../../styles/flow-canvas.css';
</style> 