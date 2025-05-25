<template>
  <el-form :model="model" ref="innerFormRef" :rules="rules" label-width="120px" v-loading="loading">
      <el-row>
    <!-- 动态渲染插槽内容 -->
    <template v-for="(field, index) in Object.keys(fields)" :key="index">
        <template v-if="fields[field]">
          <!-- 显示 -->
          <slot :name="field"></slot>
        </template>
    </template>
      </el-row>
  </el-form>
</template>

<script lang="ts" >
import { defineComponent, PropType, defineExpose } from 'vue';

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
  setup(props) {
    const innerFormRef = ref(null);

    // 暴露 validate 方法
    defineExpose({
      validate: () => {
        if (innerFormRef.value) {
          return innerFormRef.value.validate();
        } else {
          console.error('innerFormRef.value is null');
          return Promise.reject(new Error('Form reference is not available'));
        }
      },
    });

    return {
      innerFormRef,
    };
  },
});

</script>