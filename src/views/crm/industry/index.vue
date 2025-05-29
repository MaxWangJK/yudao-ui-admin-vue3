<template>
   <ContentWrap>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="160px"
      v-loading="formLoading"
    >
      <el-card shadow="never">
        <!-- 操作 -->
        <template #header>
          <div class="flex items-center justify-between">
            <CardTitle title="行业设置" />
            <el-button type="primary" @click="onSubmit" v-hasPermi="['crm:contract-config:update']">
              保存
            </el-button>
          </div>
        </template>
        <!-- 表单 -->
        <el-form-item label="提前提醒设置" prop="notifyEnabled">
          <el-tree
            ref="treeRef"
            v-model="formData.deptId"
            :data="list"
            
            :props="props"
            filterable
            @check="nodeClick"
            :cache-data="cacheData"
            node-key="id"
            multiple
            :render-after-expand="false"
            show-checkbox
            placeholder="请选择归属部门"
          />
        </el-form-item>
      </el-card>
    </el-form>
   </ContentWrap>
</template>

<script setup lang="ts">
import download from '@/utils/download'
import { IndustryApi, IndustryVO } from '@/api/crm/industry'
import IndustryForm from './IndustryForm.vue'
import { defaultProps, handleTree } from '@/utils/tree'

/** 行业 列表 */
defineOptions({ name: 'Industry' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const formData = reactive({
  deptId: undefined
})
const loading = ref(true) // 列表的加载中
const list = ref<IndustryVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const props = ref({
  label: 'name',
  children: 'children',
  isLeaf: 'isLeaf'
})
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  industryId: undefined,
  name: undefined,
  parentId: undefined,
  levelType: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const treeRef = ref('')
const cacheDataList = ref([])
const formLoading = ref(false)


const load = (node, resolve) => {
  if (!!node.data && !node.data.children) return resolve([])

  let arr = []
  node.data.children.map(item => {
    if (!item.children.length) item.isLeaf = true
    
    arr.push(item)
  })
  setTimeout(() => {
    resolve(node.data.children)
  }, 400)
}

const nodeClick = (checkedNodes,checkedKeys,halfCheckedNodes,halfCheckedKeys) => {
  // console.log('%csrc/views/crm/industry/index.vue:96 node', 'color: #007acc;', checkedKeys);
  cacheDataList.value = [...checkedKeys.checkedKeys, ...checkedKeys.halfCheckedKeys]
}

/** 查询列表 */
const getList = async () => {
  formLoading.value = true
  try {
    list.value = await IndustryApi.getIndustryPage()
    // getIds(list.value)
  } finally {
    formLoading.value = false
  }
}
// 查询选中的树
const getCheckNodes = async () => {
  let data = await IndustryApi.getIndustry()
  setCheckedKeys(data.chooseIds)
   
}

const onSubmit = async () => {
  try {
    await IndustryApi.updateIndustry({
      ids: cacheDataList.value
    })
    message.success(t('common.updateSuccess'))
  } finally {
  }
}

// const getIds = (data) => {
//   let arr = []
//   if(data && data.length) {
//     for(let i = 0; i < data.length; i++) {
//       if(data[i]['flag']) 
//     }
//   }
// }

const setCheckedKeys = (data) => {
  treeRef.value!.setCheckedKeys(data, false)
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}



/** 初始化 **/
onMounted(async() => {
  await getList()
  await getCheckNodes()
})
// onActivated(()=>{
//   getList()
// })
</script>