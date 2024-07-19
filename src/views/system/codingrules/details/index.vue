<template>
  <!-- 搜索工作栏 -->
  <ContentWrap>
    <!-- <Search :schema="allSchemas.searchSchema" @search="setSearchParams" @reset="setSearchParams">
      新增等操作按钮
      <template #actionMore>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['system:coding-rules-details:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
      </template>
    </Search> -->

    <el-button
      type="primary"
      plain
      @click="openForm('create')"
      v-hasPermi="['system:coding-rules-details:create']"
    >
      <Icon icon="ep:plus" class="mr-5px" /> 新增
    </el-button>
    <el-button
      type="primary"
      plain
      @click="handlePreview()"
        >
        <Icon icon="ep:view" class="mr-5px" />预览编码规则
    </el-button>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <Table
      :columns="allSchemas.tableColumns"
      :data="tableObject.tableList"
      :loading="tableObject.loading"
    >
      <template #action="{ row }">
        <el-button
          link
          type="primary"
          @click="openForm('update', row.id)"
          v-hasPermi="['system:coding-rules-details:update']"
        >
          编辑
        </el-button>
        <el-button
          link
          type="danger"
          v-hasPermi="['system:coding-rules-details:delete']"
          @click="handleDelete(row.id)"
        >
          删除
        </el-button>
      </template>
    </Table>
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <CodingRulesDetailsForm ref="formRef" @success="getList" />
</template>
<script setup lang="ts" name="CodingRulesDetails">
import { allSchemas } from './codingRulesDetails.data'
import * as CodingRulesDetailsApi from '@/api/system/codingrules/details'
import CodingRulesDetailsForm from './CodingRulesDetailsForm.vue'
import * as CodingRulesApi from '@/api/system/codingrules'
import { ElMessage, ElMessageBox } from 'element-plus'
const route = useRoute()

// tableObject：表格的属性对象，可获得分页大小、条数等属性
// tableMethods：表格的操作对象，可进行获得分页、删除记录等操作
// 详细可见：https://doc.iocoder.cn/vue3/crud-schema/
const { tableObject, tableMethods } = useTable({
  getListApi: async () => {
    tableObject.params.id = route.query.id
    const data = await CodingRulesDetailsApi.getCodingRulesDetailsPage(tableObject.params)
    return { list: data }
  },
  delListApi: CodingRulesDetailsApi.deleteCodingRulesDetails // 删除接口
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

/** 预览编码规则 */
const handlePreview = async () => {
  const params = {
    code: route.query.code,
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

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
