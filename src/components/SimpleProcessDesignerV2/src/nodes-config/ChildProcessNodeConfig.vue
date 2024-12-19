<template>
  <el-drawer
    :append-to-body="true"
    v-model="settingVisible"
    :show-close="false"
    :size="550"
    :before-close="saveConfig"
  >
    <template #header>
      <div class="config-header">
        <input
          v-if="showInput"
          type="text"
          class="config-editable-input"
          @blur="blurEvent()"
          v-mountedFocus
          v-model="nodeName"
          :placeholder="nodeName"
        />
        <div v-else class="node-name">
          {{ nodeName }} <Icon class="ml-1" icon="ep:edit-pen" :size="16" @click="clickIcon()" />
        </div>
        <div class="divide-line"></div>
      </div>
    </template>
    <el-tabs type="border-card" v-model="activeTabName">
      <el-tab-pane label="子流程" name="child">
        <div>
          <el-form ref="formRef" :model="configForm" label-position="top" :rules="formRules">
            <el-form-item label="选择子流程" prop="childProcessKey">
              <el-select v-model="configForm.childProcessKey" clearable>
                <el-option
                  v-for="(item, index) in childProcessOptions"
                  :key="index"
                  :label="item.name"
                  :value="item.key"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="是否多实例" prop="multiInstance">
              <el-radio-group v-model="configForm.multiInstance">
                <el-radio :value="true" :label="true">是</el-radio>
                <el-radio :value="false" :label="false">否</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="多人审批方式" prop="approveMethod" v-if="configForm.multiInstance">
              <el-radio-group v-model="configForm.approveMethod">
                <div class="flex-col">
                  <div
                    v-for="(item, index) in APPROVE_METHODS"
                    :key="index"
                    class="flex items-center"
                  >
                    <el-radio :value="item.value" :label="item.value">
                      {{ item.label }}
                    </el-radio>
                    <el-form-item prop="approveRatio">
                      <el-input-number
                        v-model="configForm.approveRatio"
                        :min="10"
                        :max="100"
                        :step="10"
                        size="small"
                        v-if="
                          item.value === ApproveMethodType.APPROVE_BY_RATIO &&
                          configForm.approveMethod === ApproveMethodType.APPROVE_BY_RATIO
                        "
                      />
                    </el-form-item>
                  </div>
                </div>
              </el-radio-group>
            </el-form-item>
            <el-form-item
              label="多实例来源"
              prop="multiInstanceSource"
              v-if="configForm.multiInstance"
            >
              <el-input
                type="textarea"
                v-model="configForm.multiInstanceSource"
                clearable
                style="width: 100%"
                placeholder="请输入多实例来源（目前仅支持流程表达式!）"
              />
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-divider />
      <div>
        <el-button type="primary" @click="saveConfig">确 定</el-button>
        <el-button @click="closeDrawer">取 消</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup lang="ts">
import { getProcessListByProcessType } from '@/api/bpm/definition'
import {
  SimpleFlowNode,
  NodeType,
  APPROVE_METHODS,
  ApproveMethodType,
  CandidateStrategy,
  ProcessTypeEnum
} from '../consts'
import { useWatchNode, useDrawer, useNodeName } from '../node'
defineOptions({
  name: 'ChildProcessNodeConfig'
})
const props = defineProps({
  flowNode: {
    type: Object as () => SimpleFlowNode,
    required: true
  }
})
// 抽屉配置
const { settingVisible, closeDrawer, openDrawer } = useDrawer()
// 当前节点
const currentNode = useWatchNode(props)
// 节点名称
const { nodeName, showInput, clickIcon, blurEvent } = useNodeName(NodeType.CHILD_PROCESS_NODE)
// 激活的 Tab 标签页
const activeTabName = ref('child')
// 子流程表单配置
const formRef = ref() // 表单 Ref
// 表单校验规则
const formRules = reactive({
  childProcessKey: [{ required: true, message: '子流程不能为空', trigger: 'change' }],
  multiInstance: [{ required: true, message: '是否多实例不能为空', trigger: 'change' }],
  approveMethod: [{ required: true, message: '多人审批方式不能为空', trigger: 'change' }],
  approveRatio: [{ required: true, message: '通过比例不能为空', trigger: 'change' }],
  multiInstanceSource: [{ required: true, message: '多实例来源不能为空', trigger: 'blur' }]
})
const configForm = ref({
  childProcessKey: '',
  multiInstance: false,
  approveMethod: ApproveMethodType.SEQUENTIAL_APPROVE,
  approveRatio: 100,
  multiInstanceSource: ''
})
const childProcessOptions = ref()

// 保存配置
const saveConfig = async () => {
  activeTabName.value = 'child'
  if (!formRef) return false
  const valid = await formRef.value.validate()
  if (!valid) return false
  const childInfo = childProcessOptions.value.find(
    (option) => option.key === configForm.value.childProcessKey
  )
  currentNode.value.name = nodeName.value!
  currentNode.value.childProcess = `${childInfo.key}:${childInfo.name}`
  currentNode.value.showText = `调用子流程：${childInfo.name}`
  if (configForm.value.multiInstance) {
    currentNode.value.candidateStrategy = CandidateStrategy.EXPRESSION
    currentNode.value.candidateParam = configForm.value.multiInstanceSource
    currentNode.value.approveMethod = configForm.value.approveMethod
    if (configForm.value.approveMethod === ApproveMethodType.APPROVE_BY_RATIO) {
      currentNode.value.approveRatio = configForm.value.approveRatio
    }
  } else {
    currentNode.value.candidateStrategy = undefined
    currentNode.value.candidateParam = undefined
    currentNode.value.approveMethod = undefined
    currentNode.value.approveRatio = undefined
  }

  settingVisible.value = false
  return true
}
// 显示子流程节点配置， 由父组件传过来
const showChildProcessNodeConfig = (node: SimpleFlowNode) => {
  nodeName.value = node.name
  if (node.childProcess && node.childProcess !== '') {
    configForm.value.childProcessKey = node.childProcess.split(':')[0]
  }
  console.log(node)
  if (node.candidateStrategy) {
    configForm.value.multiInstance = true
    configForm.value.multiInstanceSource = node.candidateParam
    configForm.value.approveMethod = node.approveMethod
    if (node.approveMethod === ApproveMethodType.APPROVE_BY_RATIO) {
      configForm.value.approveRatio = node.approveRatio
    }
    console.log(configForm.value)
  }
}

defineExpose({ openDrawer, showChildProcessNodeConfig }) // 暴露方法给父组件

onMounted(async () => {
  childProcessOptions.value = await getProcessListByProcessType(ProcessTypeEnum.CHILD)
})
</script>

<style lang="scss" scoped></style>
