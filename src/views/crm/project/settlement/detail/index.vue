<template>
  <ProjectSettlementDetailsHeader :settlement="settlement" :loading="loading" >
    <el-button
      
      type="primary"
      :loading="exportLoading"
      @click="handleExportDetailRow(settlement)"
      v-hasPermi="['crm:project-settlement:export']"
    >
      导出明细
    </el-button>
    <el-button
      type="primary"
      :loading="exportLoading"
      @click="handleExportDocxDetailRow(settlement)"
      v-hasPermi="['crm:project-settlement:export']"
    >
      导出文档
    </el-button>
  </ProjectSettlementDetailsHeader>
  
  <div class="settlement-detail-section">
    <div>一、收入项</div>
    <el-table :data="incomeTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="name" label="科目名称" />
      <el-table-column prop="amount" label="金额/元" />
      <el-table-column prop="remark" label="说明" />
    </el-table>
    <div v-if="settlement.incomeRemark" class="remark-text">备注：{{ settlement.incomeRemark }}</div>
    <div style="margin-bottom: 12px;">收入合计：<b>{{ settlement.totalIncome?.toFixed(2) ?? '--' }}</b></div>
    
    <div style="margin-top: 32px;">二、支出项</div>
    <el-table :data="expenseTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="name" label="科目名称" />
      <el-table-column prop="amount" label="金额/元" />
      <el-table-column prop="remark" label="说明" />
    </el-table>
    <div v-if="settlement.expenseRemark" class="remark-text">备注：{{ settlement.expenseRemark }}</div>
    <div style="margin-bottom: 12px;">支出合计：<b>{{ settlement.totalExpenses?.toFixed(2) ?? '--' }}</b></div>
    
    <div style="margin-top: 32px;">三、利润计算</div>
    <el-table :data="profitTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="name" label="科目名称" />
      <el-table-column prop="amount" label="金额/元" />
      <el-table-column prop="remark" label="说明" />
    </el-table>
    <div class="remark-text">备注：当期利润如有亏损则自动结转至下一季度支出项</div>

    <div style="margin-top: 32px;">四、利润分配</div>
    <el-table :data="profitDistributionTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="name" label="投资人" />
      <el-table-column prop="ratio" label="出资比例" />
      <el-table-column prop="shareAmount" label="可分配利润/元" />
      <el-table-column prop="payableAmount" label="应付金额/元" />
      <el-table-column prop="method" label="分配方式" />
    </el-table>
    <div style="margin-bottom: 12px;">合计：100%</div>

    <div style="margin-top: 32px;">五、往来款平账利润分配</div>
    <el-table :data="clearingDistributionTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="name" label="投资人" />
      <el-table-column prop="previousUnbalancedAmount" label="上期往来款未平账金额/元" />
      <el-table-column prop="afterSettlementAmount" label="本期结算平账后金额/元" />
    </el-table>
    <div style="margin-bottom: 12px;" class="remark-text">备注：未平账期间，利润分配通过甲方法定代表人个人向乙方支付,平账后按发票结算方式执行。</div>

    <div style="margin-top: 32px;">六、其他纪要</div>
    <div style="margin-bottom: 16px; color: #666;">
      <p>本利润结算分配表按照双方于{{ investmentAgreementDateText }}签订的《充电站投资合作协议》约定的条款执行。本充电站项目总投资额为 <b>{{ settlement.totalInvestment ? (settlement.totalInvestment ).toFixed(2) : '--' }}</b> 万元，具体如下：</p>
    </div>
    
    <el-table :data="investmentTable" border style="width: 100%; margin-bottom: 16px;">
      <el-table-column prop="investor" label="投资人" />
      <el-table-column prop="amount" label="出资金额/元" />
      <el-table-column prop="ratio" label="占比" />
      <el-table-column prop="method" label="出资日期" />
    </el-table>
    
    <div style="margin-bottom: 16px;">
      <p class="remark-text">备注：乙方确认，本项目乙方出资款项将专项用于充电站固定资产购置及建设，自实际出资到位之日起即转化为项目固定资产，不设赎回机制。乙方承诺其出资行为具有不可撤销性，且不得单方撤回出资、不得主张分割项目资产、不得要求返还投资本金。乙方按照实缴出资比例共享项目经营收益，承担项目经营亏损的连带责任。乙方已充分知悉新能源基础设施投资周期长、回报率受政策及市场因素影响等风险特征，承诺不因短期未实现盈利要求终止合作或主张权益。</p>
      <p class="remark-text">不可分割的公摊费包括：公司税费、公司人员工资开支、公司管理费、公司接待及福利开支、安保费、日常设备维保费等不能摊入具体项目的各项开支。</p>
      <p class="remark-text">所有成本项需提供合法发票或支付凭证，否则不予列支。</p>
    </div>
    
  </div>
</template>
<script lang="ts" setup>
import ProjectSettlementDetailsHeader from './ProjectSettlementDetailsHeader.vue'
import { useTagsViewStore } from '@/store/modules/tagsView'
import * as ProjectSettlementApi from '@/api/crm/project/settlement'

// 扩展类型，兼容 partners 字段
interface Partner {
  userId: number;
  userName?: string;
  ratio: number;
  shareAmount: number;
  payableAmount: number;
  previousUnbalancedAmount: number;
  afterSettlementAmount: number;
  investmentDate?: number[] | number | null;
  actualInvestment?: number | null;
  investment?: number | null;
}
interface ProjectSettlementWithPartners extends ProjectSettlementApi.ProjectSettlementVO {
  partners?: Partner[];
  totalInvestment?: number;
  investmentAgreementDate?: number[];
}
import download from '@/utils/download'
defineOptions({ name: 'CrmProjectSettlementDetail' })

const settlementId = ref(0) // 客户编号
const loading = ref(true) // 加载中
const message = useMessage() // 消息弹窗
const exportLoading = ref(false) // 导出的加载中
const { delView } = useTagsViewStore() // 视图操作
const { push, currentRoute } = useRouter() // 路由
const settlement = ref<ProjectSettlementWithPartners>({} as ProjectSettlementWithPartners) // 结算详情

const close = () => {
  delView(unref(currentRoute))
  push({ name: 'CrmProjectSettlement' })
}

const getSettlement = async () => {
  loading.value = true
  try {
    settlement.value = await ProjectSettlementApi.getProjectSettlement(settlementId.value)
  } finally {
    loading.value = false
  }
}

/** 初始化 */
const { params } = useRoute()
onMounted(() => {
  if (!params.id) {
    message.warning('参数错误，项目结算编号不能为空！')
    close()
    return
  }
  settlementId.value = Number(params.id)
  getSettlement()
})

/** 导出明细按钮操作 */
const handleExportDetailRow = async (row: ProjectSettlementApi.ProjectSettlementVO) => {
  try {
    await message.exportConfirm()
    exportLoading.value = true
    // 格式化日期为 'YYYY-MM-DD HH:mm:ss'
    const formatDateTime = (d: any) => {
        if (!d) return ''
        if (typeof d === 'string') return d.length > 10 ? d : d + ' 00:00:00'
        if (typeof d === 'number') {
          const date = new Date(d)
          return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')} 00:00:00`
        }
        return ''
    }
    const params = {
      
      projectId: row.projectId,
      returnTime: [formatDateTime(row.startDate), formatDateTime(row.endDate)]
    }
    const data = await ProjectSettlementApi.exportProjectSettlementDetail(params)
  download.excel(data, `${row.name || '项目'}结算明细.xls`)
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 导出明细按钮操作 */
const handleExportDocxDetailRow = async (row: ProjectSettlementApi.ProjectSettlementVO) => {
  try {
    await message.exportConfirm()
    exportLoading.value = true
    const data = await ProjectSettlementApi.exportProjectSettlementDetailDocx(params)
    download.word(data, `${row.name || '项目'}第${row.period}期利润结算分配表.docx`)
  } catch {
  } finally {
    exportLoading.value = false
  }
}

// 收入项表格数据
const incomeTable = computed(() => [
  { name: '实际营收', amount: settlement.value.actualRevenue, remark: '扣除平台管理费后的净收入' },
  { name: '政府补贴收入', amount: settlement.value.governmentSubsidy, remark: '扣除应纳税额后的净补贴额' },
  { name: '其他收入', amount: settlement.value.otherIncome, remark: '如项目或设备转让、征用赔偿款等' },
])
// ...existing code...
// 支出项表格数据
const expenseTable = computed(() => [
  { name: '电费成本', amount: settlement.value.electricityCost, remark: '以电力公司账单为准' },
  { name: '场地租金', amount: settlement.value.venueRent, remark: '按《场地租赁协议》约定 (退回为负值)' },
  { name: '场地押金', amount: settlement.value.venueDeposit, remark: '按《场地租赁协议》约定 (退回为负值)' },
  { name: '项目推介费', amount: settlement.value.projectPromotion, remark: '付给项目推荐人' },
  { name: '设备更新购置费', amount: settlement.value.equipmentUpgrade, remark: '同一场站设备更新' },
  { name: '管理费用', amount: settlement.value.managementCost, remark: '按120元/抢/月计算（用于不可分割的公摊费用）' },
  { name: '税收', amount: settlement.value.taxCost, remark: '电费进项与销项差额的13%为增值税，设备税金抵所得税' },
  { name: '上期亏损结转', amount: settlement.value.previousLossCarryover, remark: '上期未弥补亏损金额（如有）' },
  { name: '其他支出', amount: settlement.value.otherExpenses, remark: '如有请备注' },
])
// 支出备注表格数据

// 利润表格数据
const profitTable = computed(() => [
  { name: '当期利润/亏损', amount: settlement.value.netProfit, remark: '收入合计-支出合计' },
  { name: '当期可分配利润', amount: settlement.value.shareAmount && settlement.value.shareAmount < 0 ? 0 : (settlement.value.shareAmount ?? 0), remark: '当期利润亏损时填0' },
  { name: '累积净利润', amount: settlement.value.cumulativeNetProfit, remark: '累计到当期的净利润总额' },
])
const profitDistributionTable = computed(() => {
  const partners = settlement.value.partners || [];
  // 乙方比例合计
  const totalPartnerRatio = partners.reduce((sum, p) => sum + (typeof p.ratio === 'number' ? p.ratio : Number(p.ratio) || 0), 0);
  // 甲方比例 = 100 - 乙方比例合计
  const mainRatio = (100 - totalPartnerRatio).toFixed(2).replace(/\.00$/, '');
  const table = [
    { name: '甲方', ratio: `${mainRatio}%`, shareAmount: '不参与分配', payableAmount: '——', method: '——' }
  ];
  partners.forEach((p) => {
    table.push({
      name: p.userName ? `${p.userName}` : '',
      ratio: p.ratio ? `${p.ratio}%` : '',
      shareAmount: p.shareAmount?.toFixed(2) ?? '',
      payableAmount: p.payableAmount?.toFixed(2) ?? '',
      method: '往来款平账/发票结算'
    });
  });
  return table;
});

const clearingDistributionTable = computed(() => {
  const partners = settlement.value.partners || [];
  return partners.map((p) => ({
    name:  p.userName ? `${p.userName}` : '',
    previousUnbalancedAmount: p.previousUnbalancedAmount?.toFixed(2) ?? '',
    afterSettlementAmount: p.afterSettlementAmount?.toFixed(2) ?? ''
  }));
});

// 投资协议日期格式化
const investmentAgreementDateText = computed(() => {
  const date = settlement.value.investmentAgreementDate;
  if (date && date.length >= 3) {
    return `${date[0]}年${date[1]}月${date[2]}日`;
  }
  return '     年   月   日';
});

// 投资信息表格数据
const investmentTable = computed(() => {
  const partners = settlement.value.partners || [];
  const totalInvestment = settlement.value.totalInvestment || 0;
  const totalInvestmentYuan = totalInvestment * 10000; // 转换为元
  
  // 计算甲方比例
  const totalPartnerRatio = partners.reduce((sum, p) => sum + (typeof p.ratio === 'number' ? p.ratio : Number(p.ratio) || 0), 0);
  const mainRatio = 100 - totalPartnerRatio;
  
  const table = [
    {
      investor: '杭州速捷新能源运营管理有限公司（甲方）',
      amount: `${(totalInvestmentYuan * mainRatio / 100).toFixed(2)}`,
      ratio: `${mainRatio.toFixed(1)}%`,
      method: '——'
    }
  ];
  
  partners.forEach((p, index) => {
    const investmentAmount = totalInvestmentYuan * (p.ratio || 0) / 100;
    
    // 处理投资日期
    let dateText = ' 年  月  日';
    if (p.investmentDate) {
      if (Array.isArray(p.investmentDate) && p.investmentDate.length >= 3) {
        // 如果是数组格式 [2025, 10, 2]
        dateText = `${p.investmentDate[0]}年${p.investmentDate[1]}月${p.investmentDate[2]}日`;
      } else if (typeof p.investmentDate === 'number') {
        // 如果是时间戳
        const investmentDate = new Date(p.investmentDate);
        dateText = `${investmentDate.getFullYear()}年${investmentDate.getMonth() + 1}月${investmentDate.getDate()}日`;
      }
    }
    
    // 构建method字段，包含实际投资信息
    let methodText = '';
    if (p.actualInvestment !== undefined && p.actualInvestment !== null) {
      methodText = `${dateText}`;
    }
    
    table.push({
      investor: `${p.userName}（乙方${index + 1}）`,
      amount: `${investmentAmount.toFixed(2)}`,
      ratio: `${p.ratio || 0}%`,
      method: methodText
    });
  });
  
  return table;
});
</script>

<style scoped>
.settlement-detail-section {
  margin: 24px 0 0 0;
}

.remark-text {
  color: #666;
  font-size: 12px;
  line-height: 1.4;
}
</style>
