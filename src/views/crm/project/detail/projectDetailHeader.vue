<template>
  <div>
    <div class="flex items-start justify-between">
      <div>
        <el-col>
          <el-row>
            <span class="text-xl font-bold">{{ project.name || '项目详情' }}</span>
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
    <el-descriptions :column="4" direction="horizontal" class="mb-10px">
      <el-descriptions-item label="场地名称:">
        {{ siteName }}
      </el-descriptions-item>
      <el-descriptions-item label="项目总投资额:">
        {{ project.totalInvestment }} 万元
      </el-descriptions-item>
      <el-descriptions-item label="状态:">
        <dict-tag :type="DICT_TYPE.COMMON_STATUS" :value="project.projectStatus" />
      </el-descriptions-item>
      <el-descriptions-item label="类型:">
        <dict-tag :type="DICT_TYPE.CRM_PROJECT_TYPE" :value="project.type" />
      </el-descriptions-item>
      <el-descriptions-item label="场地枪数:">
        {{ project.estimatedPiles }}
      </el-descriptions-item>
      <el-descriptions-item label="部门:">
        {{ deptName }}
      </el-descriptions-item>
      <el-descriptions-item label="供电类型:">
        <dict-tag :type="DICT_TYPE.CRM_PROJECT_POWER_SUPPLY_TYPE" :value="project.powerSupplyType" />
      </el-descriptions-item>
      <el-descriptions-item label="供电答复单:" v-if="project.powerSupplyType === 2">
        <div v-if="project.powerSupplyReply">
          <el-link type="primary" :href="project.powerSupplyReply" target="_blank">查看文件</el-link>
        </div>
        <span v-else>-</span>
      </el-descriptions-item>
    </el-descriptions>

    <div v-if="project.type === 2 && project.partners && project.partners.length" class="mt-20px">
      <el-divider>合伙人明细</el-divider>
      <el-table :data="project.partners" border style="width: 100%">
        <el-table-column prop="userId" label="合伙人ID" width="120" />
        <el-table-column prop="ratio" label="出资比例(%)" />
        <el-table-column prop="investment" label="出资金额(万元)" />
      </el-table>
    </div>
  </ContentWrap>
</template>
<script lang="ts" setup>
import * as ProjectApi from '@/api/crm/project'
import * as StationSiteApi from '@/api/crm/stationsite'
import * as DeptApi from '@/api/system/dept'
import { DICT_TYPE } from '@/utils/dict'

const props = defineProps<{
  project: ProjectApi.ProjectVO
  loading: boolean
}>()

const siteName = ref('')
const deptName = ref('')

watch(
  () => props.project.siteId,
  async (siteId) => {
    if (siteId) {
      const site = await StationSiteApi.getStationSite(siteId)
      siteName.value = site.name
    } else {
      siteName.value = ''
    }
  },
  { immediate: true }
)

watch(
  () => props.project.deptId,
  async (deptId) => {
    if (deptId) {
      const dept = await DeptApi.getDept(deptId)
      deptName.value = dept.name
    } else {
      deptName.value = ''
    }
  },
  { immediate: true }
)
</script>

