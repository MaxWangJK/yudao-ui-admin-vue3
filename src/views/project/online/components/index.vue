<template>

  <!-- 列表 -->
  <ContentWrap>
    <el-form
    ref="contactRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
  >
    <AuthTable v-loading="loading" :fields="formFields" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <template #involvingModule>
        <el-table-column label="涉及模块" align="center" prop="involvingModule">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.involvingModule`" :rules="formRules.involvingModule" class="mb-0px!" v-if="!type">
              <el-input v-model="row.involvingModule" placeholder="请输入涉及模块" />
            </el-form-item>
            <div v-else>
              {{row.involvingModule}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #version>
        <el-table-column label="版本" align="center" prop="version">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.version`" :rules="formRules.version" class="mb-0px!" v-if="!type">
              <el-input v-model="row.version" placeholder="请输入版本" />
            </el-form-item>
            <div v-else>
              {{row.version}}
            </div>
          </template>
        </el-table-column>
        </template>
      <template #moduleDescription>
        <el-table-column label="模块说明" align="center" prop="moduleDescription">
          <template #default="{ row, $index }">
            <el-form-item :prop="`${$index}.moduleDescription`" :rules="formRules.moduleDescription" class="mb-0px!" v-if="!type">
              <el-input v-model="row.moduleDescription" placeholder="请输入模块说明" />
            </el-form-item>
            <div v-else>
              {{row.moduleDescription}}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #tableOther>
        <el-table-column label="操作" align="center" width="120px" v-if="!type">
          <template #default="scope">
            <el-button
              link
              type="primary"
              @click="openForm('update', scope.row.id)"
              v-hasPermi="['tts:online-module-info:update']"
            >
              编辑
            </el-button>
            <el-button
              link
              type="danger"
              @click="handleDelete(scope.row.id)"
              v-hasPermi="['tts:online-module-info:delete']"
            >
              删除
            </el-button>
          </template>   
      </el-table-column>
      </template>
    </AuthTable>
  </el-form>

    <el-row justify="center" class="mt-3" v-if="!type">
    <el-button @click="handleAdd" round>+ 添加</el-button>
  </el-row>
    <!-- 分页 -->
    <!-- <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    /> -->
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <OnlineModuleInfoForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { OnlineModuleInfoApi, OnlineModuleInfoVO } from '@/api/task/onlineModule'
import OnlineModuleInfoForm from './OnlineModuleInfoForm.vue'
import { propTypes } from '@/utils/propTypes'

/** 上线模块信息 列表 */
defineOptions({ name: 'OnlineModuleInfo' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const props = defineProps({
  onlineModuleInfo: [],
  type: propTypes.number.def(undefined),
  formFields: {
    type: Object,
    default: () => {
      return {
        involvingModule: 1,
        version: 1,
        moduleDescription: 1,
        tableOther: 1,
      }
    }
  }
})
const loading = ref(false) // 列表的加载中
const list = ref<OnlineModuleInfoVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  onlineApplicationId: undefined,
  involvingModule: undefined,
  version: undefined,
  moduleDescription: undefined,
  createTime: []
})
const formRules = reactive({
  involvingModule: [{ required: true, message: '涉及模块不能为空', trigger: 'blur' }],
  version: [{ required: true, message: '版本不能为空', trigger: 'blur' }],
  onlineApplicationId: [{ required: true, message: '模块说明不能为空', trigger: 'blur' }],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
watch(
  () => props.onlineModuleInfo,
  async (val) => {
    if (!val || val.length === 0) {
      return;
    }
    await nextTick(() => {
      list.value = val
    })
  },
  { immediate: true },


);
/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await OnlineModuleInfoApi.getOnlineModuleInfoPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

const contactRef = ref() // 表单 Ref
/** 新增按钮操作 */
const handleAdd = () => {
  const row = {
    moduleDescription: undefined,
    version: undefined,
    involvingModule: undefined,
  }
  list.value.push(row)
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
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

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await OnlineModuleInfoApi.deleteOnlineModuleInfo(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await OnlineModuleInfoApi.exportOnlineModuleInfo(queryParams)
    download.excel(data, '上线模块信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 表单校验 */
const validate = () => {
  return formRef.value.validate()
}

const getData = (data) => {
  return list.value
}
defineExpose({ validate, getData })

/** 初始化 **/
onMounted(() => {
  // getList()
})
</script>