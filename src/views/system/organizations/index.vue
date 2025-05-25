<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item label="机构名称" prop="orgName">
        <el-input
          v-model="queryParams.orgName"
          placeholder="请输入机构名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['system:organizations:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="机构名称" align="center" prop="orgName" />
      <el-table-column label="工作地址" align="center" prop="workplace" />
      <el-table-column label="企业微信凭证" align="center" prop="corpId" />
      <el-table-column label="企业微信凭证密钥" align="center" prop="corpSecret" />
      <el-table-column label="主体名称" align="center" prop="subjectName" />
      <el-table-column label="统一信用代码" align="center" prop="creditCode" />
      <el-table-column label="法人代表" align="center" prop="legalRepresentative" />
      <el-table-column label="注册地址" align="center" prop="registeredAddress" />
      <el-table-column label="开户行" align="center" prop="bankName" />
      <el-table-column label="银行账号" align="center" prop="bankAccount" />
      <el-table-column label="营业执照文件" align="center" prop="businessLicense">
        <template #default="scope">
          <el-link
            v-if="scope.row.businessLicense"
            :underline="false"
            type="primary"
            @click="previewPic(scope.row.businessLicense)"
          >
            预览
          </el-link>
          <span v-else>无附件</span>
        </template>
      </el-table-column>
      <el-table-column label="创建者" align="center" prop="creator" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="更新者" align="center" prop="updater" />
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['system:organizations:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['system:organizations:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>
  <el-image-viewer
      v-if="show"
      :url-list="urlList"
      show-progress
      @close="show = false"

    />
  <!-- 表单弹窗：添加/修改 -->
  <OrganizationsForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { OrganizationsApi, OrganizationsVO } from '@/api/system/organizations'
import OrganizationsForm from './OrganizationsForm.vue'

/** 组织机构 列表 */
defineOptions({ name: 'Organizations' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化
const show = ref(false)
const urlList = ref([])
const loading = ref(true) // 列表的加载中
const list = ref<OrganizationsVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  orgName: undefined,
  workplace: undefined,
  corpId: undefined,
  corpSecret: undefined,
  subjectName: undefined,
  creditCode: undefined,
  legalRepresentative: undefined,
  registeredAddress: undefined,
  bankName: undefined,
  bankAccount: undefined,
  businessLicense: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await OrganizationsApi.getOrganizationsPage(queryParams)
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

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

const previewPic = (val) => {
  show.value = true
  urlList.value = [val]
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await OrganizationsApi.deleteOrganizations(id)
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
    const data = await OrganizationsApi.exportOrganizations(queryParams)
    download.excel(data, '组织机构.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>