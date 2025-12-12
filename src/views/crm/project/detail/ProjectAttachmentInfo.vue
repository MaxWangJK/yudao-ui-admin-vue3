<template>
  <ContentWrap>
    <el-descriptions :column="2">
      <el-descriptions-item label="同意建桩证明">
        <div v-if="project.buildPermit">
          <el-link type="primary" :href="project.buildPermit" target="_blank">查看文件</el-link>
        </div>
        <span v-else>-</span>
      </el-descriptions-item>
      <el-descriptions-item label="场地权属证明">
        <div v-if="project.ownershipProof">
          <el-link type="primary" :href="project.ownershipProof" target="_blank">查看文件</el-link>
        </div>
        <span v-else>-</span>
      </el-descriptions-item>
      <el-descriptions-item label="项目备案">
        <div v-if="project.projectRecord">
          <el-link type="primary" :href="project.projectRecord" target="_blank">查看文件</el-link>
        </div>
        <span v-else>-</span>
      </el-descriptions-item>
      <el-descriptions-item label="其他补充材料">
        <div v-if="supplementaryMaterials.length">
          <div v-for="(file, index) in supplementaryMaterials" :key="index">
            <el-link type="primary" :href="file" target="_blank">文件{{ index + 1 }}</el-link>
          </div>
        </div>
        <span v-else>-</span>
      </el-descriptions-item>
    </el-descriptions>
  </ContentWrap>
</template>

<script setup lang="ts">
import { ProjectVO } from '@/api/crm/project'

const props = defineProps<{
  project: ProjectVO
}>()

const supplementaryMaterials = computed(() => {
  if (!props.project.supplementaryMaterials) return []
  if (Array.isArray(props.project.supplementaryMaterials)) return props.project.supplementaryMaterials
  return (props.project.supplementaryMaterials as string).split(',')
})
</script>

