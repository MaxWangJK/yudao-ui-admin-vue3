<template>
  <ContentWrap>
    <el-collapse v-model="activeNames" class="">
      <el-collapse-item name="basicInfo">
        
        <el-descriptions :column="4">
          <el-descriptions-item label="统一信用代码">
            {{ customer.creditNo }}
          </el-descriptions-item>
          <el-descriptions-item label="客户状态">
            <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_STSTUS" :value="customer.customerStatus" />
          </el-descriptions-item>
          <el-descriptions-item label="营运状态">{{ customer.serviceStatus }}</el-descriptions-item>
          <el-descriptions-item label="法定代表人">{{ customer.legalPersonName }}</el-descriptions-item>
          <el-descriptions-item label="网站">
            {{ customer.website }}
          </el-descriptions-item>
          <el-descriptions-item label="实缴注册资本">{{ customer.actualCapital }}</el-descriptions-item>
          <el-descriptions-item label="注册资本">{{ customer.registerCapital }}</el-descriptions-item>
          <el-descriptions-item label="币种">{{ customer.registerCapitalCurrency }}</el-descriptions-item>
          <el-descriptions-item label="注册地址">{{ customer.registeredAddress }}</el-descriptions-item>
          <el-descriptions-item label="实缴字符数">{{ customer.actualCharacters }}</el-descriptions-item>
          <el-descriptions-item label="成立日期">{{ customer.startDate }}</el-descriptions-item>
          <el-descriptions-item label="开户行名称">{{ customer.bankName }}</el-descriptions-item>
          <el-descriptions-item label="银行账号">
            {{ customer.bankAccount }}
          </el-descriptions-item>
          
          <el-descriptions-item label="纳税人资质">
            {{ customer.taxQualification }}
          </el-descriptions-item>
          <el-descriptions-item label="参保人数">{{ customer.socialEmployeeNum }}</el-descriptions-item>
          
          <el-descriptions-item label="营业期限">
            {{ customer.businessTerm }}
          </el-descriptions-item>
          <el-descriptions-item label="登记机关">
            {{ customer.belongOrg }}
          </el-descriptions-item>
          <el-descriptions-item label="公司类型">
            {{ customer.regType }}
          </el-descriptions-item>
          <el-descriptions-item label="工商注册号">
            {{ customer.registerNo }}
          </el-descriptions-item>
          <el-descriptions-item label="股东数量">
            {{ customer.partnerTotal }}
          </el-descriptions-item>
          <el-descriptions-item label="变更数量">
            {{ customer.changeRecordDataTotal }}
          </el-descriptions-item>
          <el-descriptions-item label="董事会人数">
            {{ customer.employeeDataTotal }}
          </el-descriptions-item>
          
          <!-- <el-descriptions-item label="备注">{{ customer.remark }}</el-descriptions-item> -->
        </el-descriptions>
        <el-descriptions :column="4">
          <el-descriptions-item label="经营范围">
            {{ customer.businessScope }}
          </el-descriptions-item>
        </el-descriptions>
      </el-collapse-item>
      
      <el-collapse-item name="systemInfo">
        <el-descriptions :column="4" v-if="PartnerDataIstrue">
          <el-descriptions-item label="股东信息">
            <PartnerData @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>

        <el-descriptions :column="4" v-if="ChangeRecordDataFormIstrue">
          <el-descriptions-item label="工商变更数据">
            <ChangeRecordDataForm @success="getIstrue" />
          </el-descriptions-item>

          <el-descriptions :column="4" v-if="EmployeeDataIstrue">
          <el-descriptions-item label="董事会成员">
            <EmployeeData @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>
        
        <el-descriptions :column="4" v-if="CompanyBranchInfoIstrue">
          <el-descriptions-item label="企业分支机构">
            <CompanyBranchInfo @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>
        
        </el-descriptions>
        <el-descriptions :column="4" v-if="CompanyaBnormalInfoIstrue">
          <el-descriptions-item label="企业经营异常信息">
            <CompanyaBnormalInfo @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>

        <el-descriptions :column="4" v-if="CompanyJudgmentDebtorInfoIstrue">
          <el-descriptions-item label="企业被执行人">
            <CompanyJudgmentDebtorInfo @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>

        <el-descriptions :column="4" v-if="CompanyCourtInfoIstrue">
          <el-descriptions-item label="企业法院公告信息">
            <CompanyCourtInfo @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>

        <el-descriptions :column="4" v-if="CompanyLawsuitInfoIstrue">
          <el-descriptions-item label="企业法律诉讼信息">
            <CompanyLawsuitInfo @success="getIstrue" />
          </el-descriptions-item>
        </el-descriptions>

        
      </el-collapse-item>
    </el-collapse>
  </ContentWrap>
</template>
<script lang="ts" setup>
import * as CustomerApi from '@/api/crm/customer'
import { DICT_TYPE } from '@/utils/dict'
import { formatDate } from '@/utils/formatTime'
import ChangeRecordDataForm from './companyInfo/changerecorddata/index.vue' // 变更
import CompanyaBnormalInfo from './companyInfo/companyabnormalinfo/index.vue' // 异常
import CompanyBranchInfo from './companyInfo/companybranchinfo/index.vue' // 企业分支机构
import CompanyCourtInfo from './companyInfo/companycourtinfo/index.vue' // 企业法院公告信息
import CompanyJudgmentDebtorInfo from './companyInfo/companyjudgmentdebtorinfo/index.vue' // 企业被执行人
import CompanyLawsuitInfo from './companyInfo/companylawsuitinfo/index.vue' // 企业法律诉讼信息
import EmployeeData from './companyInfo/employeedata/index.vue' // 董事会成员
import PartnerData from './companyInfo/partnerdata/index.vue' // 股东信息

defineOptions({ name: 'CrmCustomerDetailsInfo' })
const { customer } = defineProps<{
  customer: CustomerApi.CustomerVO // 客户明细
}>()
const { proxy } = getCurrentInstance() as any

const PartnerDataIstrue = ref(true)
const ChangeRecordDataFormIstrue = ref(true)
const EmployeeDataIstrue = ref(true)
const CompanyBranchInfoIstrue = ref(true)
const CompanyaBnormalInfoIstrue = ref(true)
const CompanyJudgmentDebtorInfoIstrue = ref(true)
const CompanyCourtInfoIstrue = ref(true)
const CompanyLawsuitInfoIstrue = ref(true)
const activeNames = ref(['basicInfo', 'systemInfo']) // 展示的折叠面板

const getIstrue = (name, val) => {
  if(name === 'PartnerDataIstrue') {
    PartnerDataIstrue.value = !!val.length
  }
  if(name === 'ChangeRecordDataFormIstrue') {
    ChangeRecordDataFormIstrue.value = !!val.length
  }
  if(name === 'EmployeeDataIstrue') {
    EmployeeDataIstrue.value = !!val.length
  }
  if(name === 'CompanyBranchInfoIstrue') {
    CompanyBranchInfoIstrue.value = !!val.length
  }
  if(name === 'CompanyaBnormalInfoIstrue') {
    CompanyaBnormalInfoIstrue.value = !!val.length
  }
  if(name === 'CompanyJudgmentDebtorInfoIstrue') {
    CompanyJudgmentDebtorInfoIstrue.value = !!val.length
  }
  if(name === 'CompanyCourtInfoIstrue') {
    CompanyCourtInfoIstrue.value = !!val.length
  }
  if(name === 'CompanyLawsuitInfoIstrue') {
    console.log('%csrc/views/crm/customer/detail/companyDetailsInfo.vue:171 val.length', 'color: #007acc;', !!val.length);
    CompanyLawsuitInfoIstrue.value = !!val.length
  }

}
</script>
<style lang="scss" scoped></style>
