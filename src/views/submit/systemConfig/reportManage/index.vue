<template>
  <div class="app-container">
    <div class="filter-container">
      <el-card shadow="never">
        <el-form :inline="true" :model="queryParams" class="demo-form-inline">
          <el-form-item label="编码">
            <el-input v-model="queryParams.code" placeholder="请输入" clearable style="width: 200px" />
          </el-form-item>
          <el-form-item label="名称">
            <el-input v-model="queryParams.name" placeholder="请输入" clearable style="width: 200px" />
          </el-form-item>
          <el-form-item label="是否启用">
            <el-select v-model="queryParams.enable" placeholder="请选择" clearable style="width: 200px">
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
            <el-button @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <div class="table-container">
      <el-card shadow="never">
        <div class="table-header">
          <el-button type="primary" icon="ep:plus" @click="handleAdd">新增</el-button>
        </div>
        
        <el-table 
          v-loading="loading" 
          :data="reportManageList" 
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          stripe
          style="width: 100%"
        >
          <el-table-column label="编码" prop="code" min-width="100" align="center" />
          <el-table-column label="名称" prop="name" min-width="120" align="center" />
          <el-table-column label="描述" prop="remark" min-width="250" align="center" show-overflow-tooltip>
            <template #default="scope">
              {{ scope.row.remark || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="排序序号" prop="orderNum" min-width="90" align="center">
            <template #default="scope">
              {{ scope.row.orderNum || 0 }}
            </template>
          </el-table-column>
          <!-- 修正点：将 status 改为 enable -->
          <el-table-column label="是否启用" prop="enable" min-width="90" align="center">
            <template #default="scope">
              <el-tag :type="scope.row.enable === 1 ? 'success' : 'info'">
                {{ scope.row.enable === 1 ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="80" align="center" fixed="right">
            <template #default="scope">
              <el-button type="primary" link icon="ep:edit" @click="handleUpdate(scope.row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>

        <pagination
          v-show="total > 0"
          :total="total"
          v-model:page="queryParams.pageNo"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
        />
      </el-card>
    </div>

    <!-- 添加或修改上报事项对话框 -->
    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form 
        ref="formRef" 
        :model="form" 
        :rules="rules" 
        label-width="100px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="编码：" prop="code">
              <el-input v-model="form.code" placeholder="请输入编码" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="名称：" prop="name">
              <el-input v-model="form.name" placeholder="请输入名称" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="排序序号：" prop="orderNum">
              <el-input-number 
                v-model="form.orderNum" 
                :min="0" 
                :max="9999" 
                controls-position="right"
                style="width: 100%" 
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <!-- 修正点：将 status 改为 enable -->
            <el-form-item label="是否启用：" prop="enable">
              <el-radio-group v-model="form.enable">
                <el-radio :label="1">是</el-radio>
                <el-radio :label="0">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row>
          <el-col :span="24">
            <el-form-item label="描述：" prop="remark">
              <el-input 
                v-model="form.remark" 
                type="textarea" 
                placeholder="请输入描述" 
                :rows="4"
                resize="none"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancel" size="large" style="width: 100px;">取消</el-button>
          <el-button type="primary" @click="submitForm" size="large" style="width: 100px;">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
// 注意：请确保你的 TypeScript 接口定义（ReportManageDTO, QueryParams, SaveParams）也已同步更新
import type { ReportManageDTO, QueryParams, SaveParams } from '@/api/submit/systemConfig/reportManage/types'
import { getReportManagePage, createReportManage, updateReportManage } from '@/api/submit/systemConfig/reportManage'
import Pagination from '@/components/Pagination/index.vue'

// 列表数据
const reportManageList = ref<ReportManageDTO[]>([])
const total = ref<number>(0)
const loading = ref<boolean>(true)

// 查询参数
const queryParams = reactive<QueryParams>({
  pageNo: 1,
  pageSize: 10,
  code: '',
  name: '',
  enable: '' // 修正点：将 status 改为 enable
})

// 表单数据
const form = reactive<SaveParams>({
  code: '',
  name: '',
  orderNum: 0,
  enable: 1, // 修正点：将 status 改为 enable
  remark: '',
  type: 'REWARDS_PUNISH_REASON'
})

// 表单验证规则
const rules = reactive<FormRules>({
  code: [{ required: true, message: '编码不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '名称不能为空', trigger: 'blur' }],
  orderNum: [{ required: true, message: '排序等级不能为空', trigger: 'blur' }],
  enable: [{ required: true, message: '是否启用不能为空', trigger: 'change' }] // 修正点：将 status 改为 enable
})

// 对话框状态
const open = ref<boolean>(false)
const title = ref<string>('')
const formRef = ref<FormInstance>()

// 初始化
onMounted(() => {
  getList()
})

// 获取列表
const getList = async () => {
  loading.value = true
  try {
    const response = await getReportManagePage(queryParams)
    reportManageList.value = response.list || []
    total.value = response.total || 0
  } catch (error) {
    console.error('获取列表失败:', error)
    ElMessage.error('获取列表失败')
  } finally {
    loading.value = false
  }
}

// 查询
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

// 重置
const resetQuery = () => {
  Object.assign(queryParams, {
    pageNo: 1,
    pageSize: 10,
    code: '',
    name: '',
    enable: '' // 修正点：将 status 改为 enable
  })
  getList()
}

// 新增
const handleAdd = () => {
  open.value = true
  title.value = '新增上报事项'
  resetForm()
}

// 修改
const handleUpdate = (row: ReportManageDTO) => {
  open.value = true
  title.value = '修改上报事项'
  // 修正点：将 status 改为 enable
  Object.assign(form, {
    ...row,
    enable: Number(row.enable) // 确保是数字类型
  })
}

// 重置表单
const resetForm = () => {
  Object.assign(form, {
    id: undefined,
    code: '',
    name: '',
    orderNum: 0,
    enable: 1, // 修正点：将 status 改为 enable
    remark: '',
    type: 'REWARDS_PUNISH_REASON'
  })
  formRef.value?.resetFields()
}

// 取消
const cancel = () => {
  open.value = false
  resetForm()
}

// 提交表单
const submitForm = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  
  try {
    if (form.id) {
      await updateReportManage(form)
      ElMessage.success('修改成功')
    } else {
      await createReportManage(form)
      ElMessage.success('新增成功')
    }
    open.value = false
    getList()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error(form.id ? '修改失败' : '新增失败')
  }
}
</script>

<style scoped>
/* 样式部分无需修改 */
.app-container {
  padding: 20px;
}

.filter-container {
  margin-bottom: 20px;
}

.table-container {
  margin-top: 20px;
}

.table-header {
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-card) {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

:deep(.el-card__body) {
  padding: 20px;
}

:deep(.el-table) {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

:deep(.el-table th) {
  background-color: #f5f7fa;
  font-weight: 600;
}

:deep(.el-table--striped .el-table__body tr.el-table__row--striped td) {
  background-color: #fafafa;
}

/* 表单样式 */
:deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
}

:deep(.el-input),
:deep(.el-input-number) {
  width: 100%;
}

:deep(.el-radio-group) {
  display: flex;
  align-items: center;
  gap: 20px;
}

.dialog-footer {
  text-align: center;
  padding-top: 10px;
  border-top: 1px solid #e4e7ed;
}

:deep(.el-dialog__footer) {
  padding: 20px;
}
</style>