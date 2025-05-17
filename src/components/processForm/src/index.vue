<template>
  <el-form :model="model" :rules="rules" label-width="120px" v-loading="loading">
      <el-row>
    <!-- 动态渲染插槽内容 -->
    <template v-for="(field, index) in Object.keys(fields)" :key="index">
        <template v-if="!fields[field]">
          <!-- 显示 -->
          <slot :name="field"></slot>
        </template>
    </template>
      </el-row>
  </el-form>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';

export default defineComponent({
  name: 'processForm',
  props: {
    model: {
      type: Object as PropType<Record<string, any>>,
      required: true,
    },
    rules: {
      type: Object as PropType<Record<string, any>>,
      required: true,
    },
    fields: {
      type: Object as PropType<Record<string, { visible: boolean; readonly: boolean }>>,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
});
</script>