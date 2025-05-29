<template>
  <ContentWrap class="mt-10px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="130px"
      v-loading="formLoading"
    >
      <el-row>
        

        <el-col :span="8" v-if="!formType">
          <el-form-item label="选择商机" prop="businessId">
            <el-select v-model="formData.businessId" filterable clearable placeholder="请选择商机" @change="onBusinessChange">
              <el-option
                v-for="dict in businessList"
                :key="dict.id"
                :label="dict.name"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8"  v-if="formType">
          <el-form-item label="选择商机" prop="businessName">
            <el-input v-model="formData.businessName" disabled placeholder="自动获取" />
            <!-- <el-select v-model="formData.businessName" filterable clearable placeholder="请选择商机" @change="onBusinessChange">
              <el-option
                v-for="dict in businessList"
                :key="dict.id"
                :label="dict.name"
                :value="dict.id"
              />
            </el-select> -->
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="formType">
          <el-form-item label="报价单编号" prop="">
            <el-input v-model="formData.no" disabled placeholder="自动获取" />
          </el-form-item>
        </el-col>
      </el-row>
      <ContentWrap style="border: none; font-weight: 700">风控信息</ContentWrap>
      <el-row>
        <el-col :span="8">
          <el-form-item label="系统授信额度" prop="customerId">
            <el-input v-model="formData.creditAmount" maxlength="10" disabled placeholder="自动获取" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="授信额度调整" prop="creditLimitNum">
            <el-input v-model="formData.creditLimitNum" @input="changeNum" clearable placeholder="请输入授信额度调整" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="最终授信额度" prop="creditLimit">
            <el-input v-model="formData.creditLimit" disabled placeholder="自动获取" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户" prop="customerId">
            <SelectComponent :customerList="customerList" :disabled="true"  placeholder="" v-model="formData.customerId"  />
            <!-- <el-select v-model="formData.customerId" placeholder="" disabled clearable>
              <el-option
                    v-for="item in customerList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
            </el-select> -->
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="公司类型" prop="cooperationType">
             <el-select v-model="formData.cooperationType" disabled filterable clearable placeholder="" class="w-1/1">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COOPERATION_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="公司类型" prop="regType">
            <el-input v-model="formData.regType" disabled placeholder="" clearable />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="上市情况" prop="listingStatus">
            <el-input v-model="formData.listingStatus" placeholder="请输入上市情况" clearable />
          </el-form-item>
        </el-col> -->
        <!-- <el-col :span="8">
          <el-form-item label="融资信息" prop="financingInfo">
            <el-input v-model="formData.financingInfo" disabled placeholder="" clearable  />
          </el-form-item>
        </el-col> -->
        <el-col :span="8">
          <el-form-item label="实缴资金" prop="actualCapital">
            <el-input v-model="formData.actualCapital" disabled placeholder="" clearable  />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="参保人数" prop="socialEmployeeNum">
            <el-input v-model="formData.socialEmployeeNum" disabled placeholder="" clearable  />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成立日期" prop="startDate">
            <el-input v-model="formData.startDate" disabled placeholder="" clearable  />
          </el-form-item>
        </el-col>
        
      </el-row>
      <el-row>
        <!-- <el-col :span="8">
          <el-form-item label="企业类型" prop="enterpriseType">
            <el-input v-model="formData.enterpriseType" clearable  />
          </el-form-item>
        </el-col> -->
        <!-- <el-col :span="8">
          <el-form-item label="营业状态" prop="serviceStatus">
            <el-input v-model="formData.serviceStatus"  placeholder="请输入营业状态" clearable />
          </el-form-item>
        </el-col> -->
        <el-col :span="8">
          <el-form-item label="被告记录" prop="defendantRecord">
            <el-radio-group v-model="formData.defendantRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="经营异常" prop="abnormalService">
            <el-radio-group v-model="formData.abnormalService" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="股权出质" prop="equityPledge">
            <el-radio-group v-model="formData.equityPledge" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="失信记录" prop="dishonestyRecord">
            <el-radio-group v-model="formData.dishonestyRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="融资记录" prop="financeRecord">
            <el-radio-group v-model="formData.financeRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="被执行记录" prop="judgmentRecord">
            <el-radio-group v-model="formData.judgmentRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="严重违法" prop="seriousIllegal">
            <el-radio-group v-model="formData.seriousIllegal" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="清算信息" prop="liquidation">
            <el-radio-group v-model="formData.liquidation" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <ContentWrap style="border: none; font-weight: 700">需求信息</ContentWrap>

      <el-row>
        <el-col :span="8">
          <el-form-item label="合作类型" prop="partnerType">
            <el-select v-model="formData.partnerType" filterable @change="changePartnerType" clearable placeholder="请选择合作类型">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PARTNER_TYPE1)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="合作主体" prop="partnerCompanyId">
            <el-select v-model="formData.partnerCompanyId" filterable clearable placeholder="请选择合作主体" @change="onPartnerChange">
              <el-option
                v-for="dict in orgList"
                :key="dict.id"
                :label="dict.orgName"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
         <el-col :span="8">
          <el-form-item label="统一信用代码" prop="creditCode">
            <el-input v-model="formData.creditCode" placeholder="" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开户行" prop="bankName">
            <el-input v-model="formData.bankName" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="银行账号" prop="bankAccount">
            <el-input v-model="formData.bankAccount" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="法人代表" prop="legalRepresentative">
            <el-input v-model="formData.legalRepresentative" disabled />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="营业执照号" prop="bBusinessLicenseNumber">
            <el-input v-model="formData.bBusinessLicenseNumber" disabled />
          </el-form-item>
        </el-col> -->
<!--        <el-col :span="8">
          <el-form-item label="营业执照" prop="businessLicense">
            <el-input v-model="formData.businessLicense" disabled />
          </el-form-item>
        </el-col>-->
        
      </el-row>
      
      <el-row>
      <el-col :span="8">
        <el-form-item label="归属部门" prop="deptId">
          <el-tree-select
            v-model="formData.deptId"
            :data="deptTree"
            :props="defaultProps"
            filterable
            disabled
            check-strictly
            node-key="id"
            placeholder="请选择归属部门"
          />
        </el-form-item>
        
      </el-col>

      <!-- <el-col :span="8">
      <el-form-item label="商机负责人" prop="requestorUserId">
        <el-select v-model="formData.requestorUserId" disabled placeholder="请选择商机负责人">
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col> -->
      <el-col :span="8">
      <el-form-item label="拓展人" prop="clueDeveloper">
        <el-select v-model="formData.clueDeveloper" disabled placeholder="">
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label="维护人" prop="maintainer">
        <el-select v-model="formData.maintainer" disabled placeholder="">
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label="方案报价人" prop="pricingUserId">
        <el-select v-model="formData.pricingUserId" disabled placeholder="请选择方案报价人">
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col>
    <!-- <el-col :span="8">
      <el-form-item label="报价签约人" prop="signUserId">
        <el-select v-model="formData.signUserId" placeholder="请选择报价签约人">
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col> -->
      <!-- <el-col :span="8">
        <el-form-item label="签约人联系电话" prop="signPhoneNumber">
          <el-input v-model="formData.signPhoneNumber" placeholder="请输入签约人联系电话" />
        </el-form-item>
      </el-col>
        <el-col :span="8">
        <el-form-item label="签约人Email" prop="signEmail">
          <el-input v-model="formData.signEmail" placeholder="请输入签约人Email" />
        </el-form-item>
      </el-col>
        <el-col :span="8">
        <el-form-item label="签约人微信" prop="signWechat">
          <el-input v-model="formData.signWechat" placeholder="请输入签约人微信" />
        </el-form-item>
      </el-col> -->
      
      <el-col :span="8">
        <el-form-item label="账期" prop="paymentTerm">
          <el-select v-model="formData.paymentTerm" disabled placeholder="请选择账期">
            <el-option
              v-for="dict in getStrDictOptions('payment_term')"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="授信方式" prop="creditMethod">
          <el-select v-model="formData.creditMethod" disabled placeholder="请选择授信方式">
            <el-option
              v-for="dict in getIntDictOptions('credit_method')"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <!-- <el-col :span="8">
        <el-form-item label="授信计算周期" prop="">
          <el-input v-model="formData.creditCalcCycle" disabled placeholder="" /> -->
          <!-- <el-select v-model="formData.creditCalcCycle" placeholder="请选择授信计算周期">
            <el-option
              v-for="dict in getIntDictOptions('credit_calc_cycle')"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select> -->
        <!-- </el-form-item>
      </el-col> -->
      <el-col :span="8">
          <el-form-item label="基础服务费合计" prop="onlinePrice">
            <el-input
              disabled
              v-model="formData.onlinePrice"
              :formatter="erpPriceInputFormatter"
            />
          </el-form-item>
        </el-col>

      <el-col :span="8">
        <el-form-item label="第几次报价" prop="quotationTimes">
          <el-input v-model="formData.quotationTimes" disabled placeholder="请输入报价次数" />
        </el-form-item>
      </el-col>
      <el-col :span="8">
          <el-form-item label="账单日" prop="statementDate">
            <el-select v-model="formData.statementDate" filterable placeholder="请选择账单日"  >
              <el-option
                v-for="(dict, index) in statement"
                :key="index"
                :label="index + 1"
                :value="index + 1"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="最晚付款日" prop="lastPayDate">
            <el-select v-model="formData.lastPayDate" filterable placeholder="请选择最晚付款日"  >
              <el-option
                v-for="(dict, index) in statement"
                :key="index"
                :label="index + 1"
                :value="index + 1"
              />
            </el-select>
          </el-form-item>
        </el-col>
       <!-- <el-col :span="8">
        <el-form-item label="票据模板" prop="invoiceTemplateId">
          <el-select v-model="formData.invoiceTemplateId" :disabled="!formData.businessId" @change="changeTemplate" placeholder="请选择票据模板">
            <el-option
              v-for="dict in templateOptions"
              :key="dict.id"
              :label="dict.name"
              :value="dict.id"
            />
          </el-select>
        </el-form-item>
      </el-col> -->
      <el-col :span="24">
        <ContentWrap style="border: none; font-weight: 700">服务费收取方式</ContentWrap>
      </el-col>

      <el-col :span="8">
          <el-form-item label="服务费收取方式" prop="serviceFeeCollectionMethodId">
            <el-select v-model="formData.serviceFeeCollectionMethodId" filterable @change="changeQuotation" placeholder="请选择服务费收取方式">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_SERVICE_FEE_COLLECTION_METHOD)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="formData.serviceFeeCollectionMethodId == 3">
          <el-form-item label="保险类型" prop="insuranceId">
            <el-select v-model="formData.insuranceId" @change="changeInsuranceId" placeholder="请选择保险类型">
              <el-option
                v-for="dict in insuranceList"
                :key="dict.id"
                :label="dict.productDetail"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8" class="toop">
          {{remark}}
          <!-- <el-form-item label="" prop="platformId">
            
          </el-form-item> -->
        </el-col>
        
       <!-- <el-col :span="8">
        <el-form-item label="授信额度" prop="creditLimit">
          <el-input v-model="formData.creditLimit" placeholder="请输入授信额度" />
        </el-form-item>
      </el-col> -->
    </el-row>
        
        <!-- <el-col :span="8">
          <el-form-item label="线下总金额" prop="offlinePrice">
            <el-input
              disabled
              v-model="formData.offlinePrice"
              :formatter="erpPriceInputFormatter"
            />
          </el-form-item>
        </el-col> -->
        
    <!-- 子表的表单 -->
    <el-tabs v-model="subTabsName" @tab-Click="handleClick">
      <el-tab-pane label="报价产品关联" name="quotationProduct">
        <QuotationProductForm ref="quotationProductFormRef" :formFields="formFields" :handleType="handleType" :quotation-id="formData.id"  :serviceFeeId ="formData.serviceFeeCollectionMethodId" :business-id="formData.businessId" :billTemplateId="formData.invoiceTemplateId" :products="formData.products" :QuotationTimes="formData.QuotationTimes" @success="setSuccess" />
      </el-tab-pane>
      <el-tab-pane label="营收分析" name="RevenueAnalysis">
        <RevenueAnalysis ref="RevenueAnalysisFormRef" :formFields="formFields" :quotation-id="formData.id" :products="formData.products" />
      </el-tab-pane>
    </el-tabs>
    <div style="text-align: right">
        <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
        <el-button @click="goBack">取 消</el-button>
    </div>
    </el-form>

  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { QuotationApi, QuotationVO } from '@/api/crm/quotation'
import { defaultProps, handleTree } from '@/utils/tree'
import { BillTemplateApi, BillTemplateVO } from '@/api/crm/billtemplate'
import QuotationProductForm from './components/QuotationProductForm.vue'
import RevenueAnalysis from './components/RevenueAnalysis.vue'
import * as ContractApi from '@/api/crm/contract'
import * as CustomerApi from '@/api/crm/customer'
import * as UserApi from '@/api/system/user'
import * as DeptApi from '@/api/system/dept'
import * as BusinessApi from '@/api/crm/business'
import { propTypes } from '@/utils/propTypes'
import { useUserStore } from '@/store/modules/user';


/** CRM 方案报价 表单 */
defineOptions({ name: 'QuotationForm' })
const props = defineProps({
  id: propTypes.number.def(undefined),
})
const serviceDesc = ref({
  1:'按单项产品的订单量(机票/张，酒店/间夜，火车票/张、用车/单)分别收取服务费',
  2: '按订单总金额乘以比例收取服务费用',
  3: ''
})
const statement = ref(new Array(31).fill(null))
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const customerList = ref([]) // 客户列表的数据
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const templateOptions = ref([]) 
const businessList = ref([]) 
const deptTree = ref() // 部门树形结构
const deptList = ref() // 部门
const orgList = ref([])
const handleType = ref('')
const insuranceList = ref([])
const remark = ref('')
const invoiceTemplateList = ref([]) 
const { proxy }: any = getCurrentInstance();

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formFields = ref({ //字段显示隐藏权限控制,字段顺序就是显示的顺序
  businessId: 1,
  no: 1,
  other: 1,
  creditAmount: 1,
  creditLimitNum: 1,
  creditLimit: 1,
  customerId: 1,
  cooperationType: 1,
  regType: 1,
  financingInfo: 1,
  actualCapital: 1,
  socialEmployeeNum: 1,
  startDate: 1,
  defendantRecord: 1,
  abnormalService: 1,
  equityPledge: 1,
  dishonestyRecord: 1,
  financeRecord: 1,
  judgmentRecord: 1,
  other1: 1,
  partnerCompanyId: 1,
  creditCode: 1,
  bankName: 1,
  bankAccount: 1,
  legalRepresentative: 1,
  deptId: 1,
  requestorUserId: 1,
  pricingUserId: 1,
  paymentTerm: 1,
  creditMethod: 1,
  creditCalcCycle: 1,
  invoiceTemplateId: 1,
  quotationTimes: 1,
  creditLimit1: 1,
  serviceFeeCollectionMethodId: 1,
  onlinePrice: 1,
  totalPrice: 1,
  productsother: 1,
  productscategory: 1,
  productsdetailType: 1,
  productsproductUnit: 1,
  productsbasicServiceFee: 1,
  productsadvancePaymentServiceFee: 1,
  productsbookingPaymentServiceFee: 1,
  productsbillSortingServiceFee: 1,
  productstotalServiceFee: 1, 
  productsproductInvoice: 1,
  productsproductInvoiceItem: 1,
  productsserviceInvoice: 1,
  productsserviceInvoiceItem: 1,
  quotationProductscategory: 1,
  quotationProductsdetailType: 1,
  quotationProductsrevenueAnalysisVOsalesVolume: 1,
  quotationProductsrevenueAnalysisVOtotalOrderVolume: 1,
  quotationProductsrevenueAnalysisVOtotalIncome: 1,
  quotationProductsrevenueAnalysisVOincomeInterestRate: 1,
  quotationProductsrevenueAnalysisVOdeductibleCost: 1,
  quotationProductsrevenueAnalysisVOprofit: 1,
  quotationProductsrevenueAnalysisVOprofitRate: 1,
  quotationProductsrevenueAnalysisVOprofitSharingRatio: 1,
  quotationProductsrevenueAnalysisVOprofitSharingIncome: 1,
  })
const formData = ref({
  no: undefined,
  customerId: undefined,
  businessId: undefined,
  invoiceTemplateId: undefined,
  processInstanceId: undefined,
  auditStatus: undefined,
  serviceFeeCollectionMethodId: undefined,
  requestorUserId: undefined,
  clueDeveloper: undefined,
  pricingUserId: undefined,
  signUserId: undefined,
  signPhoneNumber: undefined,
  signEmail: undefined,
  signWechat: undefined,
  paymentTerm: undefined,
  seriousIllegal: undefined,
  liquidation: undefined,
  creditMethod: undefined,
  creditCalcCycle: undefined,
  creditLimit: undefined,
  partnerCompanyId: undefined,
  deptId: undefined,
  creator: undefined,
  createTime: undefined,
  updater: undefined,
  onlinePrice: undefined,
  offlinePrice: undefined,
  totalPrice: undefined,
  cooperationType: undefined, // 合作类型
  companyType: undefined, // 公司类型
  listingStatus: undefined, // 上市情况
  financingInfo: undefined, // 融资信息
  paidInCapital: undefined, // 实缴资金
  insuredCount: undefined, // 参保人数
  establishmentDate: undefined, // 成立日期
  enterpriseType: undefined, // 企业类型
  businessStatus: undefined, // 营业状态
  defendantRecord: undefined, // 被告记录
  businessAbnormal: undefined, // 经营异常
  equityPledge: undefined, // 股权出质
  dishonestRecord: undefined, // 失信记录
  financingRecord: undefined, // 融资记录
  enforcementRecord: undefined, // 被执行记录
  bBankName: undefined, // 开户行
  bBankAccount: undefined, // 银行账号
  bLegalRepresentative: undefined, // 法人代表
  bBusinessLicenseNumber: undefined, // 营业执照号
  bBusinessLicense: undefined, // 营业执照
  creditAmount: undefined,
  creditLimitNum: undefined,
  quotationTimes:undefined,
  maintainer: undefined
})
const formRules = reactive({
  no: [{ required: true, message: '报价单编号不能为空', trigger: 'blur' }],
  customerId: [{ required: true, message: '客户id不能为空', trigger: 'change' }],
  businessId: [{ required: true, message: '商机编号不能为空', trigger: 'change' }],
  invoiceTemplateId: [{ required: true, message: '票据模板Id不能为空', trigger: 'change' }],
  // actualCapital: [{ required: true, message: '实缴资金不能为空', trigger: 'blur' }],
  // socialEmployeeNum: [{ required: true, message: '参保人数不能为空', trigger: 'blur' }],
  // defendantRecord: [{ required: true, message: '被告记录不能为空', trigger: 'blur' }],
  // abnormalService: [{ required: true, message: '经营异常不能为空', trigger: 'blur' }],
  // equityPledge: [{ required: true, message: '股权出质不能为空', trigger: 'blur' }],
  // dishonestyRecord: [{ required: true, message: '失信记录不能为空', trigger: 'blur' }],
  // financeRecord: [{ required: true, message: '融资记录不能为空', trigger: 'blur' }],
  // judgmentRecord: [{ required: true, message: '被执行记录不能为空', trigger: 'blur' }],
  paymentTerm: [{ required: true, message: '账期不能为空', trigger: 'change' }],
  partnerCompanyId: [{ required: true, message: '合作主体不能为空', trigger: 'change' }],
  creditMethod: [{ required: true, message: '授信方式不能为空', trigger: 'change' }],
  creditCalcCycle: [{ required: true, message: '授信计算周期不能为空', trigger: 'change' }],
  quotationTimes: [{ required: true, message: '第几次报价不能为空', trigger: 'change' }],
  serviceFeeCollectionMethodId: [{ required: true, message: '服务费收取方式不能为空', trigger: 'change' }],
  insuranceId: [{ required: true, message: '保险类型不能为空', trigger: 'change' }],
  partnerType: [{ required: true, message: '合作类型不能为空', trigger: 'change' }],
})
const formRef = ref() // 表单 Ref

/** 子表的表单 */
const subTabsName = ref('quotationProduct')
const quotationProductFormRef = ref()
watch(
  () => formData.value.products,
  (newProducts) => {
    if (!Array.isArray(newProducts)) {
      console.warn('formData.value.products is not an array');
      return;
    }

    let totalOnlinePrice = 0;
    let totalOfflinePrice = 0;

    for (const product of newProducts) {
      if (typeof product.basicServiceFee) {
        totalOnlinePrice += Number(product.basicServiceFee || null);
      }
      if (typeof product.totalServiceFee) {
        totalOfflinePrice += Number(product.totalServiceFee || null);
      }
    }
    formData.value.onlinePrice = totalOnlinePrice.toFixed(2)  || ''
    // formData.value.offlinePrice = (totalOfflinePrice + totalOnlinePrice).toFixed(2) 
    // let all =  totalOnlinePrice + totalOfflinePrice + totalOnlinePrice
    formData.value.totalPrice = totalOfflinePrice.toFixed(2) || ''
  },
  { deep: true }
);

const setSuccess = (val) => {
  formData.value.products = val
}

const changeInsuranceId = (val) => {
  let arr = insuranceList.value.filter(v => v.id === val)
  remark.value = (arr.length && arr[0]['describes'])  ? '注：' + arr[0]['describes'] : ''

}

const changeQuotation = (val) => {
  if(serviceDesc.value[val]) {
    remark.value = '注：' + serviceDesc.value[val]
  } else {
    remark.value = ''
  }
  formData.value.insuranceId = ''
  changeQuotationTimes(val)
}

const changeQuotationTimes = async(val) => {
  if(formData.value.serviceFeeCollectionMethodId && formData.value.businessId) {
    newProducts.value = []
    formData.value.products.forEach( item => {
      newProducts.value.push({
        id: item.productId,
        productUnit: item.productUnit,
        productName: item.productName,
        detailType: item.detailType,
        category: item.category
      })
    })
    let data = {
      businessId: formData.value.businessId,
      creditMethod: formData.value.creditMethod,
      serviceFeeCollectionMethodId: formData.value.serviceFeeCollectionMethodId,
      paymentTerm: formData.value.paymentTerm,
      quotationProducts: newProducts.value
    }

    let num = await QuotationApi.getServerFee(data)
    num.quotationProducts.forEach( v => {
      v.productUnit = v.serviceFeeVO.unit
    })
    formData.value.QuotationTimes = num.quotationProducts
  }
}

//获取营收分析
const RevenueAnalysisFormRef = ref('')
const newProducts = ref([])
const handleClick = (val) => {
  if (subTabsName.value == 'RevenueAnalysis') return

  if(!formData.value.serviceFeeCollectionMethodId) return message.warning('请选择服务费收取方式')

  newProducts.value = []
  formData.value.products.forEach( item => {
    newProducts.value.push({
      id: item.productId,
      onlinePrice: item.onlinePrice,
      offlinePrice: item.offlinePrice,
      productUnit: item.productUnit,
      productName: item.productName,
      detailType: item.detailType,
      category: item.category
    })
  })
  let data = {
    businessId: formData.value.businessId,
    creditMethod: formData.value.creditMethod,
    serviceFeeCollectionMethodId: formData.value.serviceFeeCollectionMethodId,
    paymentTerm: formData.value.paymentTerm,
    quotationProducts: newProducts.value
  }

  RevenueAnalysisFormRef.value.getData(data)
}


const onBusinessChange = async (businessId: string) => {
  if (!businessId) return

  changeQuotationTimes()

  handleType.value = 1
  try {
    formLoading.value = true;
    const res = await BusinessApi.getBusiness(businessId);
    formData.value.customerId = res.customerId; 
    // formData.value.creditLimit = res.creditLimit; // 保存详情信息
    formData.value.requestorUserId = res.requestorUserId; // 保存详情信息
    formData.value.paymentTerm = res.paymentTerm;
    formData.value.creditMethod = res.creditMethod;
    formData.value.creditCalcCycle = res.creditCalcCycle;
    // formData.value.deptId = res.deptId;
    formData.value.offlinePrice = res.offlinePrice; 
    formData.value.clueDeveloper = res.clueDeveloper
    formData.value.maintainer = res.maintainer
    // formData.value.onlinePrice = res.onlinePrice || ''; 
    // formData.value.totalPrice = res.totalPrice || '';
    formData.value.creditAmount = res.creditAmount;

     // 🔁 自动加载客户详情
     await onCustomerChange(res.customerId);
     await getQutotaionTimes(res.customerId);
  } catch (err) {
  } finally {
    formLoading.value = false;
  }
}

const onCustomerChange = async (customerId: string) => {
  if (!customerId) return;

  try {
    formLoading.value = true;
    const customerRes = await CustomerApi.getCustomer(customerId);
    formData.value.actualCapital = customerRes.actualCapital
    formData.value.socialEmployeeNum = customerRes.socialEmployeeNum
    formData.value.startDate = customerRes.startDate
    formData.value.actualCapital = customerRes.actualCapital
    formData.value.cooperationType = customerRes.cooperationType;
    formData.value.companyType = customerRes.companyType;
    formData.value.listingStatus = customerRes.listingStatus;
    formData.value.financingInfo = customerRes.financingInfo;
    formData.value.paidInCapital = customerRes.paidInCapital;
    formData.value.insuredCount = customerRes.insuredCount;
    formData.value.establishmentDate = customerRes.establishmentDate;
    formData.value.enterpriseType = customerRes.enterpriseType;
    formData.value.businessStatus = customerRes.businessStatus;
    formData.value.defendantRecord = customerRes.defendantRecord;
    formData.value.businessAbnormal = customerRes.businessAbnormal;
    formData.value.equityPledge = customerRes.equityPledge;
    formData.value.dishonestRecord = customerRes.dishonestRecord;
    formData.value.financingRecord = customerRes.financingRecord;
    formData.value.enforcementRecord = customerRes.enforcementRecord;
    formData.value.regType = customerRes.regType;
    formData.value.abnormalService = customerRes.abnormalService;
    formData.value.dishonestyRecord = customerRes.dishonestyRecord;
    formData.value.financeRecord = customerRes.financeRecord;
    formData.value.judgmentRecord = customerRes.judgmentRecord;
    formData.value.seriousIllegal = customerRes.seriousIllegal;
    formData.value.liquidation = customerRes.liquidation;
    
    formData.value.creditAmount = customerRes.creditAmount || 0;
    formData.value.creditLimit = ((formData.value.creditAmount || 0) + (formData.value.creditLimitNum || 0)).toFixed(2)
  } catch (err) {
    console.error('获取客户详情失败:', err);
  } finally {
    formLoading.value = false;
  }
}

const onPartnerChange = async (id: string) => {
  if (!id) return
  try {
    formLoading.value = true;
    const res = await ContractApi.getOrgInfo(id);
    formData.value.bankName = res.bankName;
    formData.value.creditCode = res.creditCode;
    formData.value.bankAccount = res.bankAccount;
    formData.value.legalRepresentative = res.legalRepresentative;
    formData.value.businessLicenseNumber = res.businessLicenseNumber;
    formData.value.businessLicense = res.businessLicense;
    // formData.value.partnerCompanyId = res.partnerCompanyId;
  } catch (err) {
  } finally {
    formLoading.value = false;
  }
}
const getQutotaionTimes = async (val) => {
  formData.value.quotationTimes = await QuotationApi.getQutoTimes({customerId: val})
}

const changeNum = (val) => {
  formData.value.creditLimit = (Number(val) + (formData.value.creditAmount || 0)).toFixed(2)
}
/** 打开弹窗 */
const open = async (type: string) => {
  formType.value = type
  // 修改时，设置数据
  if (type) {
    formLoading.value = true
    try {
      formData.value = await QuotationApi.getQuotation(type)
      formData.value.creditLimit = (formData.value.creditAmount || 0) + (formData.value.creditLimitNum || 0)
      formData.value.serviceFeeCollectionMethodId = Number(formData.value.serviceFeeCollectionMethodId)
      if(formData.value.partnerType) changePartnerType(formData.value.partnerType)

      if(formData.value.insuranceId) {
        changeInsuranceId(formData.value.insuranceId)
      } else {
        changeQuotation(formData.value.serviceFeeCollectionMethodId)
      }

    } finally {
      formLoading.value = false
    }
  }
  
  deptList.value = await DeptApi.getSimpleDeptList()
  // 获得用户列表
  invoiceTemplateList.value = await BillTemplateApi.getSimpleList()
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 校验子表单
  try {
    await quotationProductFormRef.value.validate()
  } catch (e) {
    subTabsName.value = 'quotationProduct'
    return
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as QuotationVO
    // 拼接子表的数据
    data.quotationProducts = quotationProductFormRef.value.getData()
    if (!formType.value) {
      await QuotationApi.createQuotation(data)
      message.success(t('common.createSuccess'))
    } else {
      await QuotationApi.updateQuotation(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
    goBack()
  } finally {
    formLoading.value = false
  }

}

const changeTemplate = async() => {
  handleType.value = 1
}

const goBack = ()=> {
  proxy.$router.go(-1)
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    no: undefined,
    customerId: undefined,
    businessId: undefined,
    invoiceTemplateId: undefined,
    processInstanceId: undefined,
    auditStatus: undefined,
    requestorUserId: undefined,
    clueDeveloper: undefined,
    pricingUserId: undefined,
    signUserId: undefined,
    signPhoneNumber: undefined,
    signEmail: undefined,
    signWechat: undefined,
    startTime: undefined,
    totalPrice: undefined,
    paymentTerm: undefined,
    creditMethod: undefined,
    creditCalcCycle: undefined,
    creditLimit: undefined,
    partnerCompanyId: undefined,
    deptId: undefined,
    creator: undefined,
    createTime: undefined,
    updater: undefined
  }
  formRef.value?.resetFields()
}

const changePartnerType = async (val) => {
  formData.value.creditCode = ''
  formData.value.bankName = ''
  formData.value.bankAccount = ''
  formData.value.legalRepresentative = ''
  const org = await ContractApi.getOrg({
    pageNo: 1,
    pageSize: 1000,
    partnerType: val
  })
  orgList.value = org.list

  if (orgList.value.length) {
    formData.value.partnerCompanyId = orgList.value[0]['id']
    onPartnerChange(formData.value.partnerCompanyId)
  }

}

const route = useRoute();
onMounted(async () => {
  formType.value = props.id ||  route.query.id;

  if (formType.value) open(formType.value)

  formData.value.pricingUserId = useUserStore().getUser.id;
  formData.value.deptId = useUserStore().getUser.deptId;


  // 获得客户列表
  customerList.value = await CustomerApi.getSelfCustomerSimpleList()
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
  //票据
   const data = await BillTemplateApi.getBillTemplatePage({
    pageNo: 1,
    pageSize: 1000,
  })
  templateOptions.value = data.list
  businessList.value = await BusinessApi.getSelfSimpleBusinessList({query: true})
  // 获得部门树
  deptTree.value = handleTree(await DeptApi.getSimpleDeptList())
  //服务费收取方式
  insuranceList.value = await QuotationApi.getInsuranceList()
   
});
</script>

<style scoped>
.toop {
  line-height: 32px;
  font-size: 12px;
  font-weight: 500;
  padding-left: 10px;
}
</style>
