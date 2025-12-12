<template>
  <ProjectDetailsHeader :loading="loading" :project="project">
    <el-button @click="openForm('update', project.id)" type="primary">
      编辑
    </el-button>
  </ProjectDetailsHeader>
  <el-col>
    <el-tabs>
      <el-tab-pane label="合同信息">
        <ProjectContractInfo :project="project" />
      </el-tab-pane>
      <el-tab-pane label="附件">
        <ProjectAttachmentInfo :project="project" />
      </el-tab-pane>
    </el-tabs>
  </el-col>

  <!-- 表单弹窗：添加/修改 -->
  <ProjectForm ref="formRef" @success="getProjectData(id)" />
</template>
<script lang="ts" setup>
import { useTagsViewStore } from '@/store/modules/tagsView'
import * as ProjectApi from '@/api/crm/project'
import ProjectDetailsHeader from './projectDetailHeader.vue'
import ProjectContractInfo from './ProjectContractInfo.vue'
import ProjectAttachmentInfo from './ProjectAttachmentInfo.vue'
import ProjectForm from '../ProjectForm.vue'

defineOptions({ name: 'CrmProjectDetail' })

const route = useRoute()
const message = useMessage()
const id = Number(route.params.id) // 编号
const loading = ref(true) // 加载中
const project = ref<ProjectApi.ProjectVO>({} as ProjectApi.ProjectVO) // 详情

/** 获取详情 */
const getProjectData = async (id: number) => {
  loading.value = true
  try {
    project.value = await ProjectApi.getProject(id)
  } finally {
    loading.value = false
  }
}

/** 编辑 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 初始化 */
const { delView } = useTagsViewStore() // 视图操作
const { currentRoute } = useRouter() // 路由
onMounted(async () => {
  if (!id) {
    message.warning('参数错误，项目不能为空！')
    delView(unref(currentRoute))
    return
  }
  await getProjectData(id)
})
</script>

