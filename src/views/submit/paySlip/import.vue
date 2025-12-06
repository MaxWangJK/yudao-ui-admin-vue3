<template>
  <el-dialog
    title="导入数据"
    v-model="showDialog"
    :before-close="handleClose"
    :close-on-click-modal="false"
  >
    <el-form
      size="default"
      @submit.prevent
      :model="entity"
      ref="addForm"
      :rules="rules"
      class="member"
      label-position="left"
    >
      <el-row :gutter="24">
        <el-col :span="24">
          <el-form-item label="月份" class="labelTop" prop="yearMonth">
            <el-date-picker
              v-model="entity.yearMonth"
              type="month"
              placeholder="请选择..."
              value-format="YYYY-MM"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-form-item label="文件" class="labelTop" prop="file">
            <el-upload
              ref="uploadFileRef"
              :limit="1"
              :auto-upload="false"
              drag
              action="none"
              accept=".xlsx"
              :on-exceed="exceedFile"
              :file-list="fileList"
              :show-file-list="true"
              :on-remove="handleRemove"
              :on-change="handleChange"
            >
              <el-icon class="el-icon--upload">
                <UploadFilled />
              </el-icon>
              <div class="el-upload__text">
                Drop file here or <em>click to upload</em>
              </div>
              <template #tip>
                <div class="el-upload__tip">
                  <el-link type="primary" @click="downloadTemplate" target="_blank">
                    <template #default>
                      <el-icon>
                        <Download />
                      </el-icon>
                      下载模板
                    </template>
                  </el-link>
                  ，仅支持 .xlsx 格式文件
                </div>
              </template>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer v-if="optType !== 'view'">
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage, ElLoading } from 'element-plus'
import { UploadFilled, Download } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import { importPaySlip, downloadImportTemplate } from '@/api/submit/paySlip'

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    default: false
  },
  optType: {
    type: String,
    default: 'import'
  }
})

const emit = defineEmits(['handle-close'])

const { t: $t } = useI18n()

const showDialog = computed({
  get: () => props.dialogVisible,
  set: (val) => emit('handle-close', val)
})

const addForm = ref()
const uploadFileRef = ref()

const entity = reactive({
  yearMonth: '',
  file: ''
})

const fileList = ref([])

const rules = {
  yearMonth: [
    { required: true, message: '请选择月份', trigger: 'change' }
  ],
  file: [
    { required: true, message: '请选择文件', trigger: 'change' }
  ]
}

const exceedFile = () => {
  ElMessage.warning('只能上传一个文件')
}

const handleRemove = (file) => {
  fileList.value = []
  entity.file = ''
}

const handleChange = (file) => {
  fileList.value = [file]
  entity.file = file.raw
}

const handleClose = () => {
  showDialog.value = false
  resetForm()
}

const resetForm = () => {
  if (addForm.value) {
    addForm.value.resetFields()
  }
  fileList.value = []
  entity.file = ''
}

const downloadTemplate = () => {
  downloadImportTemplate().then((res) => {
    const blob = new Blob([res], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = '工资条导入模板.xlsx'
    link.click()
    window.URL.revokeObjectURL(url)
  })
}

const save = () => {
  addForm.value.validate((valid) => {
    if (valid) {
      if (!entity.file) {
        ElMessage.warning('请选择文件')
        return
      }
      const loading = ElLoading.service({
        lock: true,
        text: '导入中...',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      const formData = new FormData()
      formData.append('file', entity.file)
      // 将yearMonth拆分成year和month两个字段
      if (entity.yearMonth) {
        const [year, month] = entity.yearMonth.split('-')
        formData.append('year', year)
        formData.append('month', month)
      }
      importPaySlip(formData).then(() => {
        loading.close()
        ElMessage.success('导入成功')
        showDialog.value = false
        resetForm()
        emit('handle-close')
      }).catch(() => {
        loading.close()
        ElMessage.error('导入失败')
      })
    }
  })
}
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: center;
}

.member {
  padding: 20px;
  background-color: #fafafa;
}

.labelTop {
  .el-form-item__label {
    padding-top: 0;
  }
}
</style>