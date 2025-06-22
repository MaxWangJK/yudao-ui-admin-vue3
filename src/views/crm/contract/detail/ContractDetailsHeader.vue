<!-- 合同详情头部组件-->
<template>
  <div>
    <div class="flex items-start justify-between">
      <div>
        <el-col>
          <el-row>
            <span class="text-xl font-bold">{{ contract.name }}</span>
          </el-row>
        </el-col>
      </div>
      <div>
        <!-- 右上：按钮 -->
        <slot></slot>
      </div>
    </div>
  </div>
  <ContentWrap class="mt-10px">
    <el-descriptions :column="3">
      <!-- <el-descriptions-item label="合同编号">{{ contract.no }}</el-descriptions-item> -->
      <el-descriptions-item label="合同名称">{{ contract.name }}</el-descriptions-item>
      <el-descriptions-item label="客户签约方">
          <div>
            <template v-if="Array.isArray(contract.customer)">
              
              <span v-for="(c, idx) in contract.customer" :key="c.id">
                {{ c.name }}<span v-if="idx < contract.customer.length - 1"><br /> </span>
              </span>
            </template>
            <template v-else>
              {{ contract.customer?.name || '' }}
            </template>
          </div>
      </el-descriptions-item>
      <el-descriptions-item label="责任人">
        {{ contract.ownerUserName }}
      </el-descriptions-item>
      <el-descriptions-item label="合同金额（元）">
        {{ erpPriceInputFormatter(contract.totalPrice) }}
      </el-descriptions-item>
      <el-descriptions-item label="签订时间">
        {{ formatDate(contract.orderDate, 'YYYY-MM-DD') }}
      </el-descriptions-item>
      <el-descriptions-item label="合同开始时间">
        {{ formatDate(contract.startTime, 'YYYY-MM-DD') }}
      </el-descriptions-item>
      <el-descriptions-item label="合同结束时间">
        {{ formatDate(contract.endTime, 'YYYY-MM-DD') }}
      </el-descriptions-item>
      <el-descriptions-item label="合同状态">
        <dict-tag :type="DICT_TYPE.CRM_AUDIT_STATUS" :value="contract.auditStatus" />
      </el-descriptions-item>
      <el-descriptions-item label="合同金额（元）">
        {{ erpPriceInputFormatter(contract.totalPrice) }}
      </el-descriptions-item>
      <el-descriptions-item label="付款金额（元）">
        {{ erpPriceInputFormatter(contract.totalReceivablePrice) }}
      </el-descriptions-item>
      <el-descriptions-item label="备注">
        {{ contract.remark }}
      </el-descriptions-item>
    </el-descriptions>
  </ContentWrap>
</template>
<script lang="ts" setup>
import * as ContractApi from '@/api/crm/contract'
import { formatDate } from '@/utils/formatTime'
import { DICT_TYPE } from '@/utils/dict'
import { erpPriceInputFormatter } from '@/utils'

defineOptions({ name: 'ContractDetailsHeader' })
defineProps<{ contract: ContractApi.ContractVO }>()
</script>
