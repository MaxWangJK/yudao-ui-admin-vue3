<template>
  <div v-loading="loading">
    <div class="flex items-start justify-between">
      <div>
        <!-- 左上：客户基本信息 -->
        <el-col>
          <el-row>
            <span class="text-xl font-bold">{{ customer.name }}</span>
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
    <!-- <el-descriptions :column="5" direction="vertical">
      <el-descriptions-item label="客户级别">
        <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_LEVEL" :value="customer.level" />
      </el-descriptions-item>
      <el-descriptions-item label="成交状态">
        {{ customer.dealStatus ? '已成交' : '未成交' }}
      </el-descriptions-item>
      <el-descriptions-item label="负责人">{{ customer.ownerUserName }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">
        {{ formatDate(customer.createTime) }}
      </el-descriptions-item>
    </el-descriptions> -->
    <!-- <el-collapse v-model="activeNames" class=""> -->
        
       <el-descriptions :column="4">
          <!-- <el-descriptions-item label="客户名称">
            {{ customer.name }}
          </el-descriptions-item> -->
          <!-- <el-descriptions-item label="成交状态">{{ customer.dealStatus ? '已成交' : '未成交' }}</el-descriptions-item> -->
          <el-descriptions-item label="客户来源">
            <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_SOURCE" :value="customer.source" />
          </el-descriptions-item>
          <!-- <el-descriptions-item label="客户级别">
            <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_LEVEL" :value="customer.level" />
          </el-descriptions-item> -->
          <el-descriptions-item label="企业代码"><!-- {{ getName(getIntDictOptions(DICT_TYPE.CRM_COOPERATION_TYPE),customer.cooperationType) }} -->
            <!-- <dict-tag :type="DICT_TYPE.CRM_COOPERATION_TYPE" :value="customer.regType" /> -->
            {{customer.enterpriseCode}}
          </el-descriptions-item>
          <el-descriptions-item label="公司类型"><!-- {{ getName(getIntDictOptions(DICT_TYPE.CRM_COOPERATION_TYPE),customer.cooperationType) }} -->
            <!-- <dict-tag :type="DICT_TYPE.CRM_COOPERATION_TYPE" :value="customer.regType" /> -->
            {{customer.regType}}
          </el-descriptions-item>
          <!-- <el-descriptions-item label="合作地区">{{ getName(getIntDictOptions(DICT_TYPE.CRM_COOPERATION_AREA),customer.cooperationArea) }}</el-descriptions-item> -->
          <!-- <el-descriptions-item label="行业">{{ getName(getIntDictOptions(DICT_TYPE.CRM_CUSTOMER_INDUSTRY),customer.industryId) }}</el-descriptions-item> -->
          <el-descriptions-item label="所属行业">
            <!-- <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_INDUSTRY" :value="customer.industryId" /> -->
            {{customer.industry}}
          </el-descriptions-item>
          <el-descriptions-item label="合作状态">
            <dict-tag :type="DICT_TYPE.CRM_CUSTOMER_STSTUS" :value="customer.customerStatus" />
          </el-descriptions-item>
          <el-descriptions-item label="	拓展人">{{ customer.clueDeveloperName }}</el-descriptions-item>
<!--          <el-descriptions-item label="线索拓展人">{{ customer.clueDeveloperName }}</el-descriptions-item>-->
          <!-- <el-descriptions-item label="协助人">{{ customer.assistName }}</el-descriptions-item> -->
          =<el-descriptions-item label="维护人">{{ customer.maintainerName }}</el-descriptions-item>
          <el-descriptions-item label="签约人">{{ customer.contractorName }}</el-descriptions-item>
<!--          <el-descriptions-item label="负责人">{{ customer.ownerUserName }}</el-descriptions-item>-->
          <el-descriptions-item label="技术对接人">{{ customer.contractorName }}</el-descriptions-item>
          <el-descriptions-item label="服务对接人">{{ customer.servicorName }}</el-descriptions-item>
          <el-descriptions-item label="结算对接人">{{ customer.settlementLeadName }}</el-descriptions-item>
<!--          <el-descriptions-item label="创建时间">{{ formatDate(customer.createTime) }}</el-descriptions-item>-->
          <el-descriptions-item label="最后跟进时间">{{ formatDate(customer.contactLastTime) }}</el-descriptions-item>
<!--          <el-descriptions-item label="手机号">{{ customer.mobile }}</el-descriptions-item>
          <el-descriptions-item label="电话">{{ customer.telephone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ customer.email }}</el-descriptions-item>-->
          
        </el-descriptions>
       
      
    <!-- </el-collapse> -->
  </ContentWrap>
</template>
<script lang="ts" setup>
import { DICT_TYPE } from '@/utils/dict'
import * as CustomerApi from '@/api/crm/customer'
import { formatDate } from '@/utils/formatTime'

defineOptions({ name: 'CrmCustomerDetailsHeader' })
defineProps<{
  customer: CustomerApi.CustomerVO // 客户信息
  loading: boolean // 加载中
}>()
</script>
