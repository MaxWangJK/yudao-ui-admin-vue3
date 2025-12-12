<template>
  <ContentWrap>
    <el-table v-loading="loading" :data="contractList" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="合同类型" fixed="left" align="center" width="120">
        <template #default="scope">
          {{ scope.row.contractTypeName }}
        </template>
      </el-table-column>
      <el-table-column label="合同名称" align="center" prop="name" min-width="200">
        <template #default="scope">
          <el-link v-if="scope.row.id" type="primary" :underline="false" @click="openDetail(scope.row.id)">
            {{ scope.row.name || '-' }}
          </el-link>
          <span v-else>{{ scope.row.name || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同编号" align="center" prop="no" width="150" />
      <el-table-column
        label="合同金额（元）"
        align="center"
        prop="totalPrice"
        width="150"
        :formatter="erpPriceTableColumnFormatter"
      />
      <el-table-column
        label="开始时间"
        align="center"
        prop="startTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="结束时间"
        align="center"
        prop="endTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column align="center" label="状态" prop="auditStatus" width="100">
        <template #default="scope">
          <dict-tag v-if="scope.row.auditStatus !== undefined" :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="scope.row.auditStatus" />
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column align="center" fixed="right" label="操作" width="120">
        <template #default="scope">
          <el-button
            v-if="scope.row.id"
            v-hasPermi="['crm:contract:update']"
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
          >
            编辑
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 合作投资协议（如果是合作投资项目） -->
    <div v-if="project.type === 2 && project.investmentAgreement" class="mt-20px">
      <el-divider>合作投资协议</el-divider>
      <el-link type="primary" :href="project.investmentAgreement" target="_blank">查看文件</el-link>
    </div>
  </ContentWrap>

  <!-- 表单弹窗：编辑 -->
  <ContractForm ref="formRef" @success="loadContracts" />
</template>

<script setup lang="ts">
import { ProjectVO } from '@/api/crm/project'
import * as ContractApi from '@/api/crm/contract'
import ContractForm from '@/views/crm/contract/ContractForm.vue'
import { dateFormatter } from '@/utils/formatTime'
import { DICT_TYPE } from '@/utils/dict'
import { erpPriceTableColumnFormatter } from '@/utils'

const props = defineProps<{
  project: ProjectVO
}>()

const loading = ref(false)
const contractList = ref<any[]>([])
const formRef = ref()

/** 加载合同信息 */
const loadContracts = async () => {
  loading.value = true
  try {
    const contracts: any[] = []
    
    // 加载场地合同
    if (props.project.cooperationAgreement) {
      try {
        const contract = await ContractApi.getContract(props.project.cooperationAgreement)
        contracts.push({
          ...contract,
          contractTypeName: '场地合同',
          contractTypeId: 1
        })
      } catch (error) {
        // 如果获取失败，至少显示合同ID和名称
        contracts.push({
          id: props.project.cooperationAgreement,
          name: props.project.cooperationAgreementName || `合同ID: ${props.project.cooperationAgreement}`,
          contractTypeName: '场地合同',
          contractTypeId: 1
        })
      }
    }
    
    // 加载EPC合同
    if (props.project.epcContractId) {
      try {
        const contract = await ContractApi.getContract(props.project.epcContractId)
        contracts.push({
          ...contract,
          contractTypeName: 'EPC合同',
          contractTypeId: 2
        })
      } catch (error) {
        contracts.push({
          id: props.project.epcContractId,
          name: props.project.epcContractName || `合同ID: ${props.project.epcContractId}`,
          contractTypeName: 'EPC合同',
          contractTypeId: 2
        })
      }
    }
    
    // 加载设备合同
    if (props.project.purchaseContractId) {
      try {
        const contract = await ContractApi.getContract(props.project.purchaseContractId)
        contracts.push({
          ...contract,
          contractTypeName: '设备合同',
          contractTypeId: 3
        })
      } catch (error) {
        contracts.push({
          id: props.project.purchaseContractId,
          name: props.project.purchaseContractName || `合同ID: ${props.project.purchaseContractId}`,
          contractTypeName: '设备合同',
          contractTypeId: 3
        })
      }
    }
    
    contractList.value = contracts
  } finally {
    loading.value = false
  }
}

/** 打开合同详情 */
const { push } = useRouter()
const openDetail = (id: number) => {
  push({ name: 'CrmContractDetail', params: { id } })
}

/** 打开表单 */
const openForm = (type = 'update', id?: number) => {
  formRef.value?.open(type, id)
}

/** 监听项目变化，重新加载合同 */
watch(
  () => props.project,
  () => {
    if (props.project?.id) {
      loadContracts()
    }
  },
  { immediate: true, deep: true }
)
</script>

