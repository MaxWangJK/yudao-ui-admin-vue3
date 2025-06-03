<template>
  <ContentWrap class="mt-10px print-container" id="printBox">
    <!-- <button v-print="print">打印</button> -->
    
    <processForm
      ref="formRef"
      v-bind="$attrs"
      :model="formData"
      :rules="formRules"
      :fields="formFields"
      label-width="120px"
      v-loading="formLoading"
    >
       <template #businessId>
        <el-col :span="8" v-if="!route.query.taskId">
          <el-form-item label="选择商机" prop="businessId">
            <el-input v-model="formData.businessName" disabled placeholder="自动获取" />
            <!-- <el-select v-model="formData.businessId" disabled clearable @change="onBusinessChange">
              <el-option
                v-for="dict in businessList"
                :key="dict.id"
                :label="dict.name"
                :value="dict.id"
              />
            </el-select> -->
          </el-form-item>
        </el-col>
      </template>
      <template #no>
        <el-col :span="8" v-if="formType">
          <el-form-item label="报价单编号" prop="">
            <el-input v-model="formData.no" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #other>
        <el-col :span="24">
          <ContentWrap style="border: none; font-weight: 700">风控信息</ContentWrap>
        </el-col>
      </template>
      <template #creditAmount>
        <el-col :span="8">
          <el-form-item label="系统授信额度" prop="customerId">
            <el-input v-model="formData.creditAmount" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #creditLimitNum>
        <el-col :span="8">
          <el-form-item label="授信额度调整" prop="creditLimitNum">
            <el-input v-model="formData.creditLimitNum" disabled @input="changeNum" clearable />
          </el-form-item>
        </el-col>
      </template>
      <template #creditLimit>
        <el-col :span="8">
          <el-form-item label="最终授信额度" prop="creditLimit">
            <el-input v-model="formData.creditLimit" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #customerId>
        <el-col :span="8">
          <el-form-item label="客户" prop="customerId">
            <SelectComponent :customerList="customerList" :disabled="true" v-model="formData.customerId"  />
            <!-- <el-select v-model="formData.customerId" disabled clearable @change="onCustomerChange">
              <el-option
                    v-for="item in customerList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
            </el-select> -->
          </el-form-item>
        </el-col>
      </template>
      <!-- <template #cooperationType>
        <el-col :span="8">
          <el-form-item label="合作类型" prop="cooperationType">
             <el-select v-model="formData.cooperationType" disabled placeholder="" filterable clearable class="w-1/1">
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_COOPERATION_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template> -->
      <template #regType>
        <el-col :span="8">
          <el-form-item label="公司类型" prop="regType">
            <el-input v-model="formData.regType" disabled clearable />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="上市情况" prop="listingStatus">
            <el-input v-model="formData.listingStatus" disabled clearable />
          </el-form-item>
        </el-col> -->
      </template>
      <!-- <template #financingInfo>
        <el-col :span="8">
          <el-form-item label="融资信息" prop="financingInfo">
            <el-input v-model="formData.financingInfo" disabled clearable  />
          </el-form-item>
        </el-col>
      </template> -->
      <template #actualCapital>
        <el-col :span="8">
          <el-form-item label="实缴资金" prop="actualCapital">
            <el-input v-model="formData.actualCapital" disabled clearable  />
          </el-form-item>
        </el-col>
      </template>
      <template #socialEmployeeNum>
        <el-col :span="8">
          <el-form-item label="参保人数" prop="socialEmployeeNum">
            <el-input v-model="formData.socialEmployeeNum" disabled clearable  />
          </el-form-item>
        </el-col>
      </template>
      <template #startDate>
        <el-col :span="8">
          <el-form-item label="成立日期" prop="startDate">
            <el-input v-model="formData.startDate" disabled clearable  />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="企业类型" prop="enterpriseType">
            <el-input v-model="formData.enterpriseType" clearable  />
          </el-form-item>
        </el-col> -->
        <!-- <el-col :span="8">
          <el-form-item label="营业状态" prop="serviceStatus">
            <el-input v-model="formData.serviceStatus" disabled  clearable />
          </el-form-item>
        </el-col> -->
      </template>
      <template #defendantRecord>
        <el-col :span="8">
          <el-form-item label="被告记录" prop="defendantRecord">
            <el-radio-group v-model="formData.defendantRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #abnormalService>
        <el-col :span="8">
          <el-form-item label="经营异常" prop="abnormalService">
            <el-radio-group v-model="formData.abnormalService" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #equityPledge>
        <el-col :span="8">
          <el-form-item label="股权出质" prop="equityPledge">
            <el-radio-group v-model="formData.equityPledge" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #dishonestyRecord>
        <el-col :span="8">
          <el-form-item label="失信记录" prop="dishonestyRecord">
            <el-radio-group v-model="formData.dishonestyRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #financeRecord>
        <el-col :span="8">
          <el-form-item label="融资记录" prop="financeRecord">
            <el-radio-group v-model="formData.financeRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #judgmentRecord>
        <el-col :span="8">
          <el-form-item label="被执行记录" prop="judgmentRecord">
            <el-radio-group v-model="formData.judgmentRecord" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #seriousIllegal>
        <el-col :span="8">
          <el-form-item label="严重违法" prop="seriousIllegal">
            <el-radio-group v-model="formData.seriousIllegal" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </template>
      <template #liquidation>
        <el-col :span="8">
          <el-form-item label="清算信息" prop="liquidation">
            <el-radio-group v-model="formData.liquidation" disabled>
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        </template>
      <div class="page-break"></div>
      <template #other1>
        <el-col :span="24">
          <ContentWrap style="border: none; font-weight: 700">需求信息</ContentWrap>
        </el-col>

      </template>
      <template #partnerCompanyId>
        <el-col :span="8">
          <el-form-item label="合作类型" prop="partnerType">
            <el-select v-model="formData.partnerType" filterable clearable :disabled="formFields.partnerType !== 2 || isTrue" placeholder="请选择合作类型">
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
            <el-select v-model="formData.partnerCompanyId" filterable clearable :disabled="formFields.partnerCompanyId !== 2 || isTrue" @change="onPartnerChange">
              <el-option
                v-for="dict in orgList"
                :key="dict.id"
                :label="dict.orgName"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <template #creditCode>
        <el-col :span="8">
          <el-form-item label="统一信用代码" prop="creditNo">
            <el-input v-model="formData.creditCode" placeholder="" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #bankName>
        <el-col :span="8">
          <el-form-item label="开户行" prop="bankName">
            <el-input v-model="formData.bankName" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #bankAccount>
        <el-col :span="8">
          <el-form-item label="银行账号" prop="bankAccount">
            <el-input v-model="formData.bankAccount" disabled />
          </el-form-item>
        </el-col>
      </template>
      <template #legalRepresentative>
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
        <!-- <el-col :span="8">
          <el-form-item label="营业执照" prop="businessLicense">
            <el-input v-model="formData.businessLicense" disabled />
          </el-form-item>
        </el-col> -->

      
      </template>
      <template #deptId>
        <el-col :span="8">
          <el-form-item label="归属部门" prop="deptId">
            <el-tree-select
              v-model="formData.deptId"
              disabled
              :data="deptTree"
              :props="defaultProps"
              filterable
              check-strictly
              placeholder=""
              node-key="id"
            />
          </el-form-item>
          
        </el-col>
    </template>
    <!-- <template #requestorUserId>
      <el-col :span="8">
        <el-form-item label="商机负责人" prop="requestorUserId">
          <el-select v-model="formData.requestorUserId" placeholder="" disabled>
            <el-option
              v-for="dict in userOptions"
              :key="dict.id"
              :label="dict.nickname"
              :value="dict.id"
            />
          </el-select>
        </el-form-item>
      </el-col> -->
    <template #clueDeveloper>
      <el-col :span="8">
      <el-form-item label="拓展人" prop="clueDeveloper">
        <el-select v-model="formData.clueDeveloper" placeholder="" disabled>
          <el-option
            v-for="dict in userOptions"
            :key="dict.id"
            :label="dict.nickname"
            :value="dict.id"
          />
        </el-select>
      </el-form-item>
    </el-col>
    </template>
    <template #maintainer>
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
      </template>
      <template #pricingUserId>
        <el-col :span="8">
          <el-form-item label="方案报价人" prop="pricingUserId">
            <el-select v-model="formData.pricingUserId" placeholder="" disabled>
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
        <el-select v-model="formData.signUserId" placeholder="" disabled>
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
      </template>
      <template #paymentTerm>
        <el-col :span="8">
          <el-form-item label="账期" prop="paymentTerm">
            <el-select v-model="formData.paymentTerm" placeholder="" disabled>
              <el-option
                v-for="dict in getStrDictOptions('payment_term')"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <template #creditMethod>
        <el-col :span="8">
          <el-form-item label="授信方式" prop="creditMethod">
            <el-select v-model="formData.creditMethod" placeholder="" disabled >
              <el-option
                v-for="dict in getIntDictOptions('credit_method')"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template>
      <!-- <template #creditCalcCycle>
        <el-col :span="8">
          <el-form-item label="授信计算周期" prop="creditCalcCycle">
          <el-input v-model="formData.creditCalcCycle" disabled placeholder="" /> -->
            <!-- <el-select v-model="formData.creditCalcCycle" placeholder="" disabled >
              <el-option
                v-for="dict in getIntDictOptions('credit_calc_cycle')"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select> -->
          <!-- </el-form-item>
        </el-col>
        </template> -->
      <!-- <template #invoiceTemplateId>
        <el-col :span="8">
          <el-form-item label="票据模板" prop="invoiceTemplateId">
            <el-select v-model="formData.invoiceTemplateId" placeholder="" disabled >
              <el-option
                v-for="dict in templateOptions"
                :key="dict.id"
                :label="dict.name"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template> -->
      <template #onlinePrice>
        <el-col :span="8">
          <el-form-item label="基础服务费合计" prop="onlinePrice">
            <el-input
              disabled
              v-model="formData.onlinePrice"
              :formatter="erpPriceInputFormatter"
            />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="8">
          <el-form-item label="线下总金额" prop="offlinePrice">
            <el-input
              disabled
              v-model="formData.offlinePrice"
              :formatter="erpPriceInputFormatter"
            />
          </el-form-item>
        </el-col> -->
      </template>
      <template #quotationTimes>
        <el-col :span="8">
          <el-form-item label="第几次报价" prop="quotationTimes">
            <el-input v-model="formData.quotationTimes" disabled placeholder="" />
          </el-form-item>
        </el-col>
      </template>
      <template #statementDate>

        <el-col :span="8">
            <el-form-item label="账单日" prop="statementDate">
              <el-select filterable v-model="formData.statementDate" :disabled="formFields.statementDate !== 2 || isTrue" placeholder="请选择账单日"  >
                <el-option
                  v-for="(dict, index) in statement"
                  :key="index"
                  :label="index + 1"
                  :value="index + 1"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </template>
        <template #lastPayDate>
          <el-col :span="8">
            <el-form-item label="最晚付款日" prop="lastPayDate">
              <el-select filterable v-model="formData.lastPayDate" :disabled="formFields.lastPayDate !== 2 || isTrue" placeholder="请选择最晚付款日"  >
                <el-option
                  v-for="(dict, index) in statement"
                  :key="index"
                  :label="index + 1"
                  :value="index + 1"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </template>

      <!-- <template #creditLimit1>
        <el-col :span="8">
          <el-form-item label="授信额度" prop="creditLimit">
            <el-input v-model="formData.creditLimit" disabled />
          </el-form-item>
        </el-col>
      
      </template> -->
      <!-- <template #serviceFeeCollectionMethodId>
        <el-col :span="8">
          <el-form-item label="服务费收取方式" prop="serviceFeeCollectionMethodId">
            <el-select v-model="formData.serviceFeeCollectionMethodId" disabled placeholder="">
              <el-option
                v-for="dict in serverMethodList"
                :key="dict.id"
                :label="dict.productDetail"
                :value="dict.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </template> -->

      
      <template #other2>
        <el-col :span="24">
          <ContentWrap style="border: none; font-weight: 700">服务费收取方式</ContentWrap>
        </el-col>
      </template>
      <template #serviceFeeCollectionMethodId>
        <el-col :span="8">
            <el-form-item label="服务费收取方式" prop="serviceFeeCollectionMethodId">
              <el-select v-model="formData.serviceFeeCollectionMethodId" @change="changeQuotation" filterable :disabled="formFields.lastPayDate !== 2 || isTrue"  placeholder="请选择服务费收取方式">
                <el-option
                  v-for="dict in getIntDictOptions(DICT_TYPE.CRM_SERVICE_FEE_COLLECTION_METHOD)"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </template>
        <template #insuranceId>
          <el-col :span="8" v-if="formData.serviceFeeCollectionMethodId == 3">
            <el-form-item label="保险类型" prop="insuranceId">
              <el-select v-model="formData.insuranceId" :disabled="formFields.lastPayDate !== 2 || isTrue" placeholder="请选择保险类型">
                <el-option
                  v-for="dict in insuranceList"
                  :key="dict.id"
                  :label="dict.productDetail"
                  :value="dict.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </template>
        <template #other3>
          <el-col :span="8" class="toop">
            {{remark}}
          </el-col>
        </template>
     <!-- <template #totalPrice>
        <el-col :span="8">
          <el-form-item label="服务费收入合计" prop="totalPrice">
            <el-input
              disabled
              v-model="formData.totalPrice"
              :formatter="erpPriceInputFormatter"
            />
          </el-form-item>
        </el-col>
      </template> -->
    </processForm>
    <!-- 子表的表单 -->
        <!-- <template #other> -->
          <!-- <el-tabs v-model="subTabsName" @tab-Click="handleClick">
            <el-tab-pane label="报价产品关联" name="quotationProduct"> -->
              <el-col :span="24">
          <ContentWrap style="border: none; font-weight: 700">报价产品关联</ContentWrap>
        </el-col>
          <ContentWrap>
              <!-- <QuotationProductForm ref="quotationProductFormRef" :formFields="formFields" :products="formData.products" :quotation-id="formData.id" :business-id="formData.businessId" :billTemplateId="formData.invoiceTemplateId" @success="setSuccess" /> -->
              <QuotationProductForm ref="quotationProductFormRef" :formFields="formFields" :handleType="handleType" :quotation-id="formData.id"  :serviceFeeId ="formData.serviceFeeCollectionMethodId" :business-id="formData.businessId" :billTemplateId="formData.invoiceTemplateId" :products="formData.products" :QuotationTimes="formData.QuotationTimes" @success="setSuccess" />
          </ContentWrap>
            <!-- </el-tab-pane> -->
            <!-- <el-tab-pane label="营收分析" name="RevenueAnalysis"> -->
          <ContentWrap style="border: none; font-weight: 700">营收分析</ContentWrap>
          <ContentWrap>
            <RevenueAnalysis ref="RevenueAnalysisFormRef" :formFields="formFields" :quotation-id="formData.id" :products="formData.products" />
          </ContentWrap>
          <!-- </el-tab-pane>
          </el-tabs> -->
        <!-- </template> -->
  </ContentWrap>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { QuotationApi, QuotationVO } from '@/api/crm/quotation'
import { defaultProps, handleTree } from '@/utils/tree'
import { BillTemplateApi, BillTemplateVO } from '@/api/crm/billtemplate'
import QuotationProductForm from './components/QuotationProductForm.vue'
import * as ContractApi from '@/api/crm/contract'
import * as CustomerApi from '@/api/crm/customer'
import * as UserApi from '@/api/system/user'
import * as DeptApi from '@/api/system/dept'
import * as BusinessApi from '@/api/crm/business'
import { propTypes } from '@/utils/propTypes'
import { getLimitForm } from '@/api/bpm/form'
import RevenueAnalysis from './components/RevenueAnalysis.vue'


/** CRM 方案报价 表单 */
defineOptions({ name: 'QuotationForm' })

const remark = ref('')
const serverMethodList = ref([])
const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const customerList = ref([]) // 客户列表的数据
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表
const templateOptions = ref([]) 
const businessList = ref([]) 
const deptTree = ref() // 部门树形结构
const deptList = ref() // 部门
const orgList = ref([])
const props = defineProps({
  id: propTypes.number.def(undefined),
})
const invoiceTemplateList = ref([]) 
const { proxy }: any = getCurrentInstance();
//这里是打印的配置项
const print=ref({
  id: 'printBox',//这里的id就是上面我们的打印区域id，实现指哪打哪
  popTitle: '报价', // 打印配置页上方的标题
  extraHead: '', // 最上方的头部文字，附加在head标签上的额外标签，使用逗号分割
  preview: false, // 是否启动预览模式，默认是false
  previewTitle: '预览的标题', // 打印预览的标题
  pageBreak: 'auto', // 自动分页
  previewPrintBtnLabel: '预览结束，开始打印', // 打印预览的标题下方的按钮文本，点击可进入打印
  zIndex: 20002, // 预览窗口的z-index，默认是20002，最好比默认值更高
  previewBeforeOpenCallback() { console.log('正在加载预览窗口！'); }, // 预览窗口打开之前的callback
  previewOpenCallback() { console.log('已经加载完预览窗口，预览打开了！') }, // 预览窗口打开时的callback
  beforeOpenCallback() { console.log('开始打印之前！') }, // 开始打印之前的callback
  openCallback() { console.log('执行打印了！') }, // 调用打印时的callback
  closeCallback() { console.log('关闭了打印工具！') }, // 关闭打印的callback(无法区分确认or取消)
  clickMounted() { console.log('点击v-print绑定的按钮了！') },

})
const handleType = ref('')
const serviceDesc = ref({
  1:'按单项产品的订单量(机票/张，酒店/间夜，火车票/张、用车/单)分别收取服务费',
  2: '按订单总金额乘以比例收取服务费用',
  3: ''
})
const statement = ref(new Array(31).fill(null))
const insuranceList = ref([])
const isTrue = ref(false)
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
  seriousIllegal: 1,
  liquidation: 1,
  other1: 1,
  partnerCompanyId: 1,
  creditCode: 1,
  bankName: 1,
  bankAccount: 1,
  legalRepresentative: 1,
  deptId: 1,
  requestorUserId: 1,
  clueDeveloper: 1,
  maintainer: 1,
  pricingUserId: 1,
  paymentTerm: 1,
  creditMethod: 1,
  creditCalcCycle: 1,
  invoiceTemplateId: 1,
  onlinePrice: 1,
  quotationTimes: 1,
  statementDate: 1,
  lastPayDate: 1,
  other2: 1,
  serviceFeeCollectionMethodId: 1,
  insuranceId: 1,
  other3: 1,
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
  requestorUserId: undefined,
  expanderUserId: undefined,
  pricingUserId: undefined,
  signUserId: undefined,
  signPhoneNumber: undefined,
  signEmail: undefined,
  signWechat: undefined,
  paymentTerm: undefined,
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
})
const formRules = reactive({
  // no: [{ required: true, message: '报价单编号不能为空', trigger: 'blur' }],
  // customerId: [{ required: true, message: '客户id不能为空', trigger: 'change' }],
  // businessId: [{ required: true, message: '商机编号不能为空', trigger: 'change' }],
  // invoiceTemplateId: [{ required: true, message: '票据模板Id不能为空', trigger: 'change' }],
  // actualCapital: [{ required: true, message: '实缴资金不能为空', trigger: 'blur' }],
  // socialEmployeeNum: [{ required: true, message: '参保人数不能为空', trigger: 'blur' }],
  // defendantRecord: [{ required: true, message: '被告记录不能为空', trigger: 'blur' }],
  // abnormalService: [{ required: true, message: '经营异常不能为空', trigger: 'blur' }],
  // equityPledge: [{ required: true, message: '股权出质不能为空', trigger: 'blur' }],
  // dishonestyRecord: [{ required: true, message: '失信记录不能为空', trigger: 'blur' }],
  // financeRecord: [{ required: true, message: '融资记录不能为空', trigger: 'blur' }],
  // judgmentRecord: [{ required: true, message: '被执行记录不能为空', trigger: 'blur' }],
  // paymentTerm: [{ required: true, message: '账期不能为空', trigger: 'change' }],
  // partnerCompanyId: [{ required: true, message: '合作主体不能为空', trigger: 'change' }],
  // creditMethod: [{ required: true, message: '授信方式不能为空', trigger: 'change' }],
  // creditCalcCycle: [{ required: true, message: '授信计算周期不能为空', trigger: 'change' }],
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

const onBusinessChange = async (businessId: string) => {
  if (!businessId) return

  handleType.value = 1

  try {
    formLoading.value = true;
    const res = await BusinessApi.getBusiness(businessId);
    formData.value.customerId = res.customerId; 
    formData.value.creditLimit = res.creditLimit; // 保存详情信息
    formData.value.requestorUserId = res.requestorUserId; // 保存详情信息
    formData.value.paymentTerm = res.paymentTerm;
    formData.value.creditMethod = res.creditMethod;
    formData.value.creditCalcCycle = res.creditCalcCycle;
    formData.value.deptId = res.deptId;
    formData.value.offlinePrice = res.offlinePrice; 
    formData.value.onlinePrice = res.onlinePrice; 
    formData.value.totalPrice = res.totalPrice;
     // 🔁 自动加载客户详情
     await onCustomerChange(res.customerId);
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
  } catch (err) {
    console.error('获取客户详情失败:', err);
  } finally {
    formLoading.value = false;
  }
}

const changeInsuranceId = (val) => {
  let arr = insuranceList.value.filter(v => v.id === val)
  remark.value = (arr.length && arr[0]['describes'])  ? '注：' + arr[0]['describes'] : ''

}

// const changeQuotation = (val) => {
//   if(serviceDesc.value[val]) {
//     remark.value = '注：' + serviceDesc.value[val]
//   } else {
//     remark.value = ''
//   }
//   // formData.value.insuranceId = ''
// }

const changeQuotation = (val) => {
  if(serviceDesc.value[val]) {
    remark.value = '注：' + serviceDesc.value[val]
  } else {
    remark.value = ''
  }
  formData.value.insuranceId = ''
  changeQuotationTimes(val)
  handleClick()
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

const onPartnerChange = async (id: string) => {
  if (!id) return
  try {
    formLoading.value = true;
    const res = await ContractApi.getOrgInfo(id);
    formData.value.bankName = res.bankName;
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

const setSuccess = (val) => {
  formData.value.products = val
}

const changeNum = (val) => {
  formData.value.creditLimit = (Number(val) + (formData.value.creditAmount || 0)).toFixed(2)
}
//获取营收分析
const RevenueAnalysisFormRef = ref('')
const newProducts = ref([])
const handleClick = (val) => {
  // if (subTabsName.value == 'RevenueAnalysis') return

  if(!formData.value.serviceFeeCollectionMethodId) return message.warning('请选择服务费收取方式')

  newProducts.value = []
  formData.value.products.forEach( item => {
    newProducts.value.push({
      id: item.productId,
      // onlinePrice: item.onlinePrice,
      // offlinePrice: item.offlinePrice,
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
/** 打开弹窗 */
const open = async (type: string) => {
  formType.value = type
  // 修改时，设置数据
  if (type) {
    formLoading.value = true
    try {
      let totalOnlinePrice = 0;
      let totalOfflinePrice = 0;

      formData.value = await QuotationApi.getQuotation(type)
      
      for (const product of formData.value.products) {
        if (typeof product.onlinePrice) {
          totalOnlinePrice += Number(product.onlinePrice);
        }
        // if (typeof product.offlinePrice) {
        //   totalOfflinePrice += Number(product.offlinePrice);
        // }
      }
      handleClick()
      formData.value.serviceFeeCollectionMethodId = Number(formData.value.serviceFeeCollectionMethodId)
      // formData.value.onlinePrice = totalOnlinePrice.toFixed(2)
      // formData.value.offlinePrice = (totalOfflinePrice + totalOnlinePrice).toFixed(2) 
      // let all =  totalOnlinePrice + totalOfflinePrice + totalOnlinePrice
      // formData.value.totalPrice = all.toFixed(2)
      if(formData.value.insuranceId) {
        changeInsuranceId(formData.value.insuranceId)
      } else {
        changeQuotation(formData.value.serviceFeeCollectionMethodId)
      }
      formData.value.creditLimit = ((formData.value.creditAmount || 0) + (formData.value.creditLimitNum || 0)).toFixed(2)
    } finally {
      formLoading.value = false
    }
  }
  
  deptList.value = await DeptApi.getSimpleDeptList()
  // 获得用户列表
  invoiceTemplateList.value = await BillTemplateApi.getSimpleList()
}

const printContent = () => {
  // 使用 window.print() 来触发打印
  window.print();
}

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.innerFormRef.validate()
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
    await QuotationApi.updateQuotation(data)
    // message.success(t('common.updateSuccess'))
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }

}
defineExpose({ open, submitForm }) // 提供 open 方法，用于打开弹窗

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
    ownerUserId: undefined,
    expanderUserId: undefined,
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

const route = useRoute();
//获取字段权限
const getLimit = async () => {
  let data = {
    modelNodeId: route.query.taskDefinitionKey,
    processDefinitionId: route.query.processDefinitionId
  }
  let field = await getLimitForm(data)
  for(let key in formFields.value) {
    
    if(formFields.value.hasOwnProperty(key)) {
      field.fields.map( v => {
        let newKey = v.field
        if(v.field.indexOf('.') > -1) {
          newKey = v.field.split('.').join('')
        }

        if(newKey === key) formFields.value[key] =  v.permission
      })
    }
  }
}

onMounted(async () => {
  isTrue.value = !!route.query.isDetail
  formType.value = props.id ||  route.query.id;

  if (formType.value) open(formType.value)

  if(route.query.processDefinitionId) getLimit()

  // 获得客户列表
  customerList.value = await CustomerApi.getCustomerSimpleList()
  // 获得用户列表
  userOptions.value = await UserApi.getSimpleUserList()
  //票据
   const data = await BillTemplateApi.getBillTemplatePage({
    pageNo: 1,
    pageSize: 1000,
  })
  templateOptions.value = data.list
  businessList.value = await BusinessApi.getSelfSimpleBusinessList()
  // 获得部门树
  deptTree.value = handleTree(await DeptApi.getSimpleDeptList())
  //服务费收取方式
  // let serverList = await QuotationApi.getServerMethodList({pageNo: 1, pageSize: 1000})
  //  serverMethodList.value = serverList.list
    //服务费收取方式
  insuranceList.value = await QuotationApi.getInsuranceList()
  const org = await ContractApi.getOrg({
    pageNo: 1,
    pageSize: 1000
  })
  orgList.value = org.list
});
</script>

<style scoped>
.toop {
  line-height: 32px;
  font-size: 12px;
  font-weight: 500;
  padding-left: 10px;
}
@media print {
  body, html {
    width: 100%;
    height: auto;
    margin: 0;
    padding: 0;
  }
  table {
    font-size: 12px; /* 缩小字体大小 */
    margin: 0;
    padding: 0;
    /* transform: scale(0.8); */
    width: 100%; /* 让表格宽度自适应页面宽度 */
    /* table-layout: fixed; 固定表格布局 */
    word-wrap: break-word; /* 自动换行 */
    page-break-inside: auto; /* 允许表格在页面内分页 */
    /* transform: rotate(270deg); */

  }
  ::v-deep .el-table {
    table-layout: auto !important; /* 动态调整表格布局 */
    width: 100% !important; /* 确保表格宽度自适应 */
    /* transform: rotate(90deg); */
  }
  ::v-deep .el-table__header-wrapper .el-table__header,
  ::v-deep .el-table__body-wrapper .el-table__body {
    width: 100% !important; /* 确保表头和表体宽度一致 */
  }
  ::v-deep .el-table .cell.el-tooltip {
    text-overflow: clip;
    white-space: normal;
    min-width: none;
    width: auto !important;
    border: none !important;
  }
  th, td {
    padding: 2px; /* 减小单元格内边距 */
    word-wrap: break-word; /* 自动换行 */
    white-space: normal; /* 允许内容换行 */
  }
  tr {
    page-break-inside: avoid; /* 避免表格行被分割 */
  }
  @page {
    margin: 0;
  }
  #app {
    display: none; /* 隐藏不需要打印的内容 */
  }
  #print-section {
    display: block; /* 显示需要打印的内容 */
  }
  .page-break {
    page-break-after: always;
  }
  .print-container {
    max-width: 100%;
    height: auto;
    page-break-inside: avoid;
  }
  .time-in-top-left {
    display: none; /* 或者 position: absolute; left: -1000px; */
  }
  .bottom-left-corner {
    display: none; /* 或者 position: absolute; left: -1000px; */
  }
}
</style>