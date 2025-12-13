<template>
  <doc-alert title="代码生成（单表）" url="https://doc.iocoder.cn/new-feature/" />
  <doc-alert title="代码生成（树表）" url="https://doc.iocoder.cn/new-feature/tree/" />
  <doc-alert title="代码生成（主子表）" url="https://doc.iocoder.cn/new-feature/master-sub/" />
  <doc-alert title="单元测试" url="https://doc.iocoder.cn/unit-test/" />

  <!-- 搜索 -->
  <ContentWrap>
    <el-form
      ref="queryFormRef"
      :inline="true"
      :model="queryParams"
      class="-mb-15px"
      label-width="68px"
    >
      <el-form-item label="表名称" prop="tableName">
        <el-input
          v-model="queryParams.tableName"
          class="!w-240px"
          clearable
          placeholder="请输入表名称"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="表描述" prop="tableComment">
        <el-input
          v-model="queryParams.tableComment"
          class="!w-240px"
          clearable
          placeholder="请输入表描述"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-240px"
          end-placeholder="结束日期"
          start-placeholder="开始日期"
          type="daterange"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery">
          <Icon class="mr-5px" icon="ep:search" />
          搜索
        </el-button>
        <el-button @click="resetQuery">
          <Icon class="mr-5px" icon="ep:refresh" />
          重置
        </el-button>
        <el-button v-hasPermi="['infra:codegen:create']" type="primary" @click="openImportTable()">
          <Icon class="mr-5px" icon="ep:zoom-in" />
          导入
        </el-button>
        <el-button
          v-hasPermi="['infra:codegen:delete']"
          type="danger"
          :disabled="checkedIds.length === 0"
          @click="handleDeleteBatch"
        >
          <Icon class="mr-5px" icon="ep:delete" />
          批量删除
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" @selection-change="handleRowCheckboxChange">
      <el-table-column type="selection" width="55" />
      <el-table-column align="center" label="数据源">
        <template #default="scope">
          {{
            dataSourceConfigList.find((config) => config.id === scope.row.dataSourceConfigId)?.name
          }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="表名称" prop="tableName" width="200" />
      <el-table-column
        :show-overflow-tooltip="true"
        align="center"
        label="表描述"
        prop="tableComment"
        width="200"
      />
      <el-table-column align="center" label="实体" prop="className" width="200" />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="创建时间"
        prop="createTime"
        width="180"
      />
      <el-table-column
        :formatter="dateFormatter"
        align="center"
        label="更新时间"
        prop="createTime"
        width="180"
      />
      <el-table-column align="center" fixed="right" label="操作" width="300px">
        <template #default="scope">
          <el-button
            v-hasPermi="['infra:codegen:preview']"
            link
            type="primary"
            @click="handlePreview(scope.row)"
          >
            预览
          </el-button>
          <el-button
            v-hasPermi="['infra:codegen:update']"
            link
            type="primary"
            @click="handleUpdate(scope.row.id)"
          >
            编辑
          </el-button>
          <el-button
            v-hasPermi="['infra:codegen:delete']"
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
          >
            删除
          </el-button>
          <el-button
            v-hasPermi="['infra:codegen:update']"
            link
            type="primary"
            @click="handleSyncDB(scope.row)"
          >
            同步
          </el-button>
          <el-button
            v-hasPermi="['infra:codegen:download']"
            link
            type="primary"
            @click="handleGenTable(scope.row)"
          >
            生成代码
          </el-button>
          <el-button
            v-hasPermi="['infra:codegen:download']"
            link
            type="success"
            @click="handleQuickGenTable(scope.row)"
          >
            快速生成代码
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      v-model:limit="queryParams.pageSize"
      v-model:page="queryParams.pageNo"
      :total="total"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 弹窗：导入表 -->
  <ImportTable ref="importRef" @success="getList" />
  <!-- 弹窗：预览代码 -->
  <PreviewCode ref="previewRef" />

  <!-- 弹窗：快速生成代码 -->
  <Dialog title="快速生成代码到指定路径" v-model="quickGenDialogVisible" width="600px">
    <el-form
      ref="quickGenFormRef"
      :model="quickGenForm"
      :rules="quickGenRules"
      label-width="120px"
      v-loading="quickGenLoading"
    >
      <el-form-item label="前端路径" prop="frontendPath">
        <el-input
          v-model="quickGenForm.frontendPath"
          placeholder="请输入前端代码生成路径，如：D:\workspace\frontend\src"
        />
      </el-form-item>

      <el-form-item label="后端路径" prop="backendPath">
        <el-input
          v-model="quickGenForm.backendPath"
          placeholder="请输入后端代码生成路径，如：D:\workspace\backend\src"
        />
      </el-form-item>

      <el-form-item label="覆盖选项" prop="overwrite">
        <el-checkbox v-model="quickGenForm.overwrite">
          覆盖已存在的文件
        </el-checkbox>
        <div class="form-item-tip">
          勾选后将覆盖目标路径中已存在的同名文件，请谨慎操作
        </div>
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="submitQuickGen" type="primary" :disabled="quickGenLoading">
        确 定
      </el-button>
      <el-button @click="quickGenDialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script lang="ts" setup>
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import * as CodegenApi from '@/api/infra/codegen'
import * as DataSourceConfigApi from '@/api/infra/dataSourceConfig'
import ImportTable from './ImportTable.vue'
import PreviewCode from './PreviewCode.vue'

defineOptions({ name: 'InfraCodegen' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const { push } = useRouter() // 路由跳转

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  tableName: undefined,
  tableComment: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const dataSourceConfigList = ref<DataSourceConfigApi.DataSourceConfigVO[]>([]) // 数据源列表

// 快速生成代码相关
const quickGenDialogVisible = ref(false) // 快速生成代码弹窗显示状态
const quickGenLoading = ref(false) // 快速生成代码加载状态
const quickGenFormRef = ref() // 快速生成代码表单引用
const currentTableRow = ref<CodegenApi.CodegenTableVO>() // 当前选中的表行数据

// 快速生成代码表单数据
const quickGenForm = reactive({
  frontendPath: '',
  backendPath: '',
  overwrite: false
})

// 快速生成代码表单验证规则
const quickGenRules = reactive({
  frontendPath: [
    { required: true, message: '请输入前端代码生成路径', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: any) => {
        if (!value) {
          callback()
          return
        }
        // 简单的路径格式验证
        const isValidPath = /^[a-zA-Z]:\\|^\/|^\./.test(value) || value.includes('/')
        if (!isValidPath) {
          callback(new Error('请输入有效的路径格式'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  backendPath: [
    { required: true, message: '请输入后端代码生成路径', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: any) => {
        if (!value) {
          callback()
          return
        }
        // 简单的路径格式验证
        const isValidPath = /^[a-zA-Z]:\\|^\/|^\./.test(value) || value.includes('/')
        if (!isValidPath) {
          callback(new Error('请输入有效的路径格式'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await CodegenApi.getCodegenTablePage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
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

/** 导入操作 */
const importRef = ref()
const openImportTable = () => {
  importRef.value.open()
}

/** 编辑操作 */
const handleUpdate = (id: number) => {
  push('/codegen/edit?id=' + id)
}

/** 预览操作 */
const previewRef = ref()
const handlePreview = (row: CodegenApi.CodegenTableVO) => {
  previewRef.value.open(row.id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await CodegenApi.deleteCodegenTable(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 批量删除操作 */
const checkedIds = ref<number[]>([])
const handleRowCheckboxChange = (rows: CodegenApi.CodegenTableVO[]) => {
  checkedIds.value = rows.map((row) => row.id)
}

const handleDeleteBatch = async () => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起批量删除
    await CodegenApi.deleteCodegenTableList(checkedIds.value)
    checkedIds.value = []
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 同步操作  */
const handleSyncDB = async (row: CodegenApi.CodegenTableVO) => {
  // 基于 DB 同步
  const tableName = row.tableName
  try {
    await message.confirm('确认要强制同步' + tableName + '表结构吗?', t('common.reminder'))
    await CodegenApi.syncCodegenFromDB(row.id)
    message.success('同步成功')
  } catch {}
}

/** 生成代码操作 */
const handleGenTable = async (row: CodegenApi.CodegenTableVO) => {
  const res = await CodegenApi.downloadCodegen(row.id)
  download.zip(res, 'codegen-' + row.className + '.zip')
}

/** 快速生成代码操作 */
const handleQuickGenTable = (row: CodegenApi.CodegenTableVO) => {
  currentTableRow.value = row
  quickGenDialogVisible.value = true
  resetQuickGenForm()
}





/** 提交快速生成代码表单 */
const submitQuickGen = async () => {
  // 校验表单
  if (!quickGenFormRef.value) return
  await quickGenFormRef.value.validate()

  // 确认操作
  try {
    const confirmMessage = quickGenForm.overwrite
      ? '确认生成代码到指定路径？这将覆盖已存在的文件！'
      : '确认生成代码到指定路径？'
    await message.confirm(confirmMessage, '确认操作')
  } catch {
    return
  }

  // 提交请求
  quickGenLoading.value = true
  try {
    await CodegenApi.generateCodeToPath({
      tableId: currentTableRow.value!.id,
      backendPath: quickGenForm.backendPath,
      frontendPath: quickGenForm.frontendPath,
      overwrite: quickGenForm.overwrite
    })
    message.success('代码生成成功！')
    quickGenDialogVisible.value = false
  } catch (error) {
    console.error('代码生成失败:', error)
    message.error('代码生成失败，请检查路径是否正确')
  } finally {
    quickGenLoading.value = false
  }
}

/** 重置快速生成代码表单 */
const resetQuickGenForm = () => {
  quickGenForm.frontendPath = ''
  quickGenForm.backendPath = ''
  quickGenForm.overwrite = false
  quickGenFormRef.value?.resetFields()
}

/** 初始化 **/
onMounted(async () => {
  await getList()
  // 加载数据源列表
  dataSourceConfigList.value = await DataSourceConfigApi.getDataSourceConfigList()
})
</script>

<style scoped>
.preset-paths {
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.preset-label {
  font-size: 12px;
  color: #606266;
  margin-right: 4px;
}

.form-item-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
}
</style>
