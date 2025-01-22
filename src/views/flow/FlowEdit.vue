<template>
  <SplitPane>
    <template #toolbar>
      <FlowToolbar></FlowToolbar>
    </template>
    <template #left>
      <FlowAccordion />
    </template>
    <template #center>
      <FlowCanvas />
    </template>
    <template #right>
      <Accordion :items="accordionData" />
    </template>
  </SplitPane>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'
import { Graph } from '@maxgraph/core'
import { SplitPane, Accordion, FlowAccordion, FlowCanvas, FlowToolbar } from '../components/wu-flow-lib'
import { accordionData } from '@/assets/data/accordion-data'

const graph = ref<Graph>()
provide('graph', graph)
</script>
  