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
      <el-form-item label="项目名称" prop="deptId">
        <el-select
          v-model="queryParams.deptId"
          class="!w-240px"
          placeholder="请选择项目名称"
          @keyup.enter="handleQuery"
        >
          <el-option
            v-for="item in deptList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="项目合伙人" prop="ownerUserId">
        <el-input
          v-model="queryParams.ownerUserId"
          placeholder="请输入项目合伙人"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="类型" prop="type">
        <el-select
          v-model="queryParams.type"
          placeholder="请选择类型"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PROJECT_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
          
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>
  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column align="center" label="项目名称" prop="deptName" min-width="250"/>
      <el-table-column align="center" label="场地租赁合同" prop="cooperationAgreement" width="200">
        <template #default="scope">
          <template v-if="scope.row.cooperationAgreement && scope.row.cooperationAgreementConfig == undefined">
            <el-link :underline="false" type="primary" @click="openContractDetail(scope.row.cooperationAgreement)" >
              {{ scope.row.cooperationAgreementName }}
            </el-link>
          </template>
          <template v-else-if="scope.row.cooperationAgreement && scope.row.cooperationAgreementConfig == 1">
            <el-link :underline="false" type="success" @click="openContractDetail(scope.row.cooperationAgreement)" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.cooperationAgreementConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="设备采购合同" prop="purchaseContractId" width="200">
        <template #default="scope">
          <template v-if="scope.row.purchaseContractId && scope.row.purchaseContractConfig == undefined">
            <el-link :underline="false" type="primary"  @click="openContractDetail(scope.row.purchaseContractId)" >
              {{ scope.row.purchaseContractName }}
            </el-link>
          </template>
          <template v-else-if="scope.row.purchaseContractId && scope.row.purchaseContractConfig == 1">
            <el-link :underline="false" type="success"  @click="openContractDetail(scope.row.purchaseContractId)" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.purchaseContractConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="EPC施工合同" prop="epcContractId" width="200">
        <template #default="scope">
          <template v-if="scope.row.epcContractId && scope.row.epcContractConfig == undefined">
            <el-link :underline="false" type="primary" @click="openContractDetail(scope.row.epcContractId)" >
              {{ scope.row.epcContractName }}
            </el-link>
          </template>
          <template v-else-if="scope.row.epcContractId && scope.row.epcContractConfig == 1">
            <el-link :underline="false" type="success" @click="openContractDetail(scope.row.epcContractId)" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.epcContractConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      
      <el-table-column align="center" label="同意建桩证明" prop="buildPermit" width="150">
        <template #default="scope">
          <template v-if="scope.row.buildPermit && scope.row.buildPermitConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.buildPermit" >
              {{ extractFileName(scope.row.buildPermit) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.buildPermit && scope.row.buildPermitConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.buildPermit" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.buildPermitConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      
      <el-table-column align="center" label="场地权属证明" prop="ownershipProof" width="150">
        <template #default="scope">
          <template v-if="scope.row.ownershipProof && scope.row.ownershipProofConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.ownershipProof" >
              {{ extractFileName(scope.row.ownershipProof) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.ownershipProof && scope.row.ownershipProofConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.ownershipProof" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.ownershipProofConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="项目备案" prop="projectRecord" width="150">
        <template #default="scope">
          <template v-if="scope.row.projectRecord && scope.row.projectRecordConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.projectRecord" >
              {{ extractFileName(scope.row.projectRecord) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.projectRecord && scope.row.projectRecordConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.projectRecord" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.projectRecordConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="合作投资协议" prop="investmentAgreement" width="150">
        <template #default="scope">
          <template v-if="scope.row.investmentAgreement && scope.row.investmentAgreementConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.investmentAgreement" >
              {{ extractFileName(scope.row.investmentAgreement) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.investmentAgreement && scope.row.investmentAgreementConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.investmentAgreement" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.investmentAgreementConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="投资分成协议" prop="investmentShareAgreement" width="150">
        <template #default="scope">
          <template v-if="scope.row.investmentShareAgreement && scope.row.investmentShareAgreementConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.investmentShareAgreement" >
              {{ extractFileName(scope.row.investmentShareAgreement) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.investmentShareAgreement && scope.row.investmentShareAgreementConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.investmentShareAgreement" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.investmentShareAgreementConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="供电答复单" prop="powerSupplyReply" width="150">
        <template #default="scope">
          <template v-if="scope.row.powerSupplyReply && scope.row.powerSupplyReplyConfig == undefined">
            <el-link :underline="false" type="primary" :href="scope.row.powerSupplyReply" >
              {{ extractFileName(scope.row.powerSupplyReply) }}
            </el-link>
          </template>
          <template v-else-if="scope.row.powerSupplyReply && scope.row.powerSupplyReplyConfig == 1">
            <el-link :underline="false" type="success" :href="scope.row.powerSupplyReply" >
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.powerSupplyReplyConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>
      <el-table-column align="center" label="其他补充材料" prop="supplementaryMaterials" min-width="150">
        <template #default="scope">
          <template v-if="scope.row.supplementaryMaterials && scope.row.supplementaryMaterialsConfig == undefined">
            <el-link :underline="false" type="primary" @click="openSupplementaryDialog(scope.row.supplementaryMaterials)">
              查看
            </el-link>
          </template>
          <template v-else-if="scope.row.supplementaryMaterials && scope.row.supplementaryMaterialsConfig == 1">
            <el-link :underline="false" type="success" @click="openSupplementaryDialog(scope.row.supplementaryMaterials)">
              已核验
            </el-link>
          </template>
          <template v-else-if="scope.row.supplementaryMaterialsConfig == 2">
            <span style="color: gray;">无需</span>
          </template>
          <template v-else>
            <span style="color: red;">缺项</span>
          </template>
        </template>
      </el-table-column>

      <el-table-column label="操作" fixed="right" align="center" width="120">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['crm:project:update']"
          >
            编辑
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

  <!-- 表单弹窗：添加/修改 -->
  <ProjectDocumentForm ref="formRef" @success="getList" />
  <!-- 其他补充材料弹窗 -->
  <Dialog v-model="supplementaryDialogVisible" title="其他补充材料" width="500px" :close-on-click-modal="false">
    <div v-if="Array.isArray(supplementaryFiles) && supplementaryFiles.length">
      <ul>
        <li v-for="(file) in supplementaryFiles" :key="file">
          <el-link :href="file" target="_blank" :underline="false">{{ extractFileName(file) }}</el-link>
        </li>
      </ul>
    </div>
    <div v-else>
      暂无文件
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import * as ProjectApi  from '@/api/crm/project'
import * as DeptApi from '@/api/system/dept'
import ProjectDocumentForm from './ProjectDocumentForm.vue'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'

/** CRM 项目档案 列表 */
defineOptions({ name: 'CrmProjectDocument' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ProjectApi.ProjectVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  deptId: undefined,
  siteId: undefined,
  ownerUserId: undefined,
  type: undefined,
  projectStatus: 0,
  estimatedPiles: undefined,
  createTime: [],
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中
const deptList = ref<DeptApi.DeptVO[]>([])

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectApi.getProjectPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 打开场地详情 */
const { push } = useRouter()
const openSiteDetail = (id: number) => {
  push({ name: 'CrmStationSiteDetail', params: { id } })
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
    await ProjectApi.deleteProject(id)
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
    const data = await ProjectApi.exportProject(queryParams)
    download.excel(data, 'CRM 项目信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

const calculateCostPerPile = (row) => {
  // 检查枪数是否有效（非空、非零、数字类型）
  if (!row.estimatedPiles || isNaN(row.estimatedPiles) || row.estimatedPiles <= 0) {
    return ''; // 无效值返回空字符串
  }
  
  // 检查总投资额是否有效
  if (!row.totalInvestment || isNaN(row.totalInvestment)) {
    return ''; // 无效值返回空字符串
  }
  
  // 计算并保留两位小数
  const cost = (row.totalInvestment / row.estimatedPiles).toFixed(2);
  return parseFloat(cost); // 转为数字类型避免显示多余的0
};

// 从URL中提取文件名
const extractFileName = (url: any) => {
  if (!url || typeof url !== 'string') return '';
  let filename = '';
  try {
    const path = new URL(url).pathname;
    filename = decodeURIComponent(path.substring(path.lastIndexOf('/') + 1));
  } catch {
    try {
      filename = decodeURIComponent(url.substring(url.lastIndexOf('/') + 1));
    } catch {
      return '';
    }
  }
  // 处理类似 1_1752329278882.pdf => 1.pdf
  const firstUnderscore = filename.indexOf('_');
  const lastDot = filename.lastIndexOf('.');
  if (firstUnderscore > 0 && lastDot > firstUnderscore) {
    return filename.substring(0, firstUnderscore) + filename.substring(lastDot);
  }
  return filename;
}

/** 打开合同详情 */
const openContractDetail = (id: number) => {
  push({ name: 'CrmContractDetail', params: { id } })
}

// 其他补充材料弹窗相关
const supplementaryDialogVisible = ref(false)
const supplementaryFiles = ref([])
const openSupplementaryDialog = (files) => {
  supplementaryFiles.value = Array.isArray(files) ? files : [files]
  supplementaryDialogVisible.value = true
}

defineExpose({
  openSupplementaryDialog,
  supplementaryDialogVisible,
  supplementaryFiles
})

/** 初始化 **/
onMounted(async () => {
  await getList()
    // 加载部门列表
  deptList.value = await DeptApi.querySimpleDeptList(3)
})
</script>