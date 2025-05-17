<template>
  <el-table :data="data" v-loading="loading" :stripe="stripe" :show-overflow-tooltip="showOverflowTooltip" style="width: 100%">
    <!-- 插槽内容 -->
    <template v-for="(slotName, index) in Object.keys(fields)" :key="index">
      <template v-if="!fields[slotName]">
        <slot :name="slotName" :scope="scope"></slot>
      </template>
    </template>
    <slot name="other" :scope="scope"></slot>

  </el-table>
</template>

<script lang="ts">
import { defineComponent, PropType, useSlots } from 'vue';

export default defineComponent({
  name: 'AuthTable',
  props: {
    data: {
      type: Array as PropType<any[]>,
      required: true,
    },
    columns: {
      type: Object as PropType<Record<string, { visible: boolean; label: string; width?: string }>>,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    stripe: {
      type: Boolean,
      default: true,
    },
    showOverflowTooltip: {
      type: Boolean,
      default: true,
    },
    fields: {
      type: Object,
      required: true,
    },
  },
  setup() {
    const slots = useSlots();
    return {
      slots,
    };
  },
});
</script>