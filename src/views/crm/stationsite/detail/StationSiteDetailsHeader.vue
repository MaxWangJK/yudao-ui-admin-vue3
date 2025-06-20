<template>
  <div v-loading="loading">
    <div class="flex items-start justify-between">
      <div>
        <el-col>
          <el-row>
            <span class="text-md font-bold">{{ stationSite.name }}</span>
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
    <el-descriptions :column="3" direction="horizontal" class="mb-10px">
      <el-descriptions-item label="场地类型:">
        <dict-tag :type="DICT_TYPE.CRM_STATION_SITE_TYPE" :value="stationSite.siteType ?? ''" />
      </el-descriptions-item>
      <el-descriptions-item label="场地状态:">
        <dict-tag :type="DICT_TYPE.CRM_STATION_SITE_STATUS" :value="stationSite.siteStatus ?? ''" />
      </el-descriptions-item>
      <el-descriptions-item label="地址:">
        {{ stationSite.areaName || '-' }}{{ stationSite.detailAddress }}
      </el-descriptions-item>
      <el-descriptions-item label="可建充电枪数:">
        {{ stationSite.estimatedPiles ?? '-' }}
      </el-descriptions-item>
      <!-- <el-descriptions-item label="总车位数:">
        {{ stationSite.parkingSpace ?? '-' }}
      </el-descriptions-item> -->
      <el-descriptions-item label="业主方:">
        {{ stationSite.ownerName || '-' }}
      </el-descriptions-item>
      <el-descriptions-item label="物管方:">
        {{ stationSite.managementName || '-' }}
      </el-descriptions-item>
      <el-descriptions-item label="责任人:">
        {{ stationSite.ownerUserName || '-' }}
      </el-descriptions-item>
      <el-descriptions-item label="推荐人姓名:">
        {{ stationSite.recommenderName || '-' }}
      </el-descriptions-item>
      <el-descriptions-item label="推荐人联系方式:">
        {{ stationSite.recommenderContact || '-' }}
      </el-descriptions-item>


    </el-descriptions>
    
  </ContentWrap>
</template>
<script lang="ts" setup>
import { DICT_TYPE } from '@/utils/dict'
import { StationSiteVO } from '@/api/crm/stationsite'

defineOptions({ name: 'CrmStationSiteDetailsHeader' })
defineProps<{
  stationSite: StationSiteVO // 场地信息
  loading: boolean // 加载中
}>()
</script>
