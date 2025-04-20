<template>
  <el-tree-select
    v-bind="attrs"
    :data="deptList"
    :props="defaultProps"
    check-strictly
    node-key="id"
    placeholder="请选择"
    :multiple="multiple"
    :show-checkbox="showCheckbox"
    :filterable="filterable"
    :clearable="clearable"
  />
</template>

<script lang="ts" setup>
import { defaultProps, handleTree } from '@/utils/tree'
import * as DeptApi from '@/api/system/dept'

defineOptions({ name: 'DeptTreeSelect' })

const attrs = useAttrs()

// 接受父组件参数
interface Props {
  multiple: boolean, //是否多选
  showCheckbox: boolean, //是否多选
  filterable:boolean, //是否允许搜索
  formCreateInject?: any
}

const props = withDefaults(defineProps<Props>(), {
   multiple: false,
   showCheckbox: false,
   filterable:false,
   clearable:false
})

 
const deptList = ref<Tree[]>([]) // 树形结构
onMounted(async () => {
  const rule =  props.formCreateInject.rule
  const data = await DeptApi.getSimpleDeptList()	//1.调用后端接口获取数据
  if (!data || data.length === 0) {
    return
  }
  deptList.value = handleTree(data)
  rule.options= data
})

</script>
