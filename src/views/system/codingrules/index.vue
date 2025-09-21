<template>
  <!-- 搜索工作栏 -->
  <ContentWrap>
    <Search :schema="allSchemas.searchSchema" @search="setSearchParams" @reset="setSearchParams">
      <!-- 新增等操作按钮 -->
      <template #actionMore>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['system:coding-rules:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
      </template>
    </Search>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <Table
      :columns="allSchemas.tableColumns"
      :data="tableObject.tableList"
      :loading="tableObject.loading"
      :pagination="{
        total: tableObject.total
      }"
      v-model:pageSize="tableObject.pageSize"
      v-model:currentPage="tableObject.currentPage"
    >
      <template #action="{ row }">
        <el-button
            link
            type="primary"
            @click="handlePreview(row.code)"
            v-hasPermi="['system:coding-rules:update']"
          >
            预览
          </el-button>
          <el-button
            link
            type="primary"
            @click="handleSetting(row.id, row.code)"
            v-hasPermi="['system:coding-rules:update']"
          >
            规则设置
          </el-button>
        <el-button
          link
          type="primary"
          @click="openForm('update', row.id)"
          v-hasPermi="['system:coding-rules:update']"
        >
          编辑
        </el-button>
        <el-button
          link
          type="danger"
          v-hasPermi="['system:coding-rules:delete']"
          @click="handleDelete(row.id)"
        >
          删除
        </el-button>
      </template>
    </Table>
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <CodingRulesForm ref="formRef" @success="getList" />
</template>
<script setup lang="ts" name="CodingRules">
import { allSchemas } from './codingRules.data'
import * as CodingRulesApi from '@/api/system/codingrules'
import CodingRulesForm from './CodingRulesForm.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Action } from 'element-plus'
const router = useRouter()


// tableObject：表格的属性对象，可获得分页大小、条数等属性
// tableMethods：表格的操作对象，可进行获得分页、删除记录等操作
// 详细可见：https://doc.iocoder.cn/vue3/crud-schema/
const { tableObject, tableMethods } = useTable({
  getListApi: CodingRulesApi.getCodingRulesPage, // 分页接口
  delListApi: CodingRulesApi.deleteCodingRules // 删除接口
})
// 获得表格的各种操作
const { getList, setSearchParams } = tableMethods

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = (id: number) => {
  tableMethods.delList(id, false)
}

// 预览编码规则
const handlePreview = async (code: string) => {
  const params = {
    code,
    preview: true
  }
 const previewData = await CodingRulesApi.previewCodingRulesApi(params)
 ElMessageBox.alert(
    `<strong>${previewData}</strong>`,
    '编码规则预览',
    {
      dangerouslyUseHTMLString: true,
    }
  )
}

// 设置编码规则
const handleSetting = (id?: number, code?: string) => {
  router.push({
    name: 'CodingRulesDetails',
    query: { id, code }
  })
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
