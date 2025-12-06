<template>
  <div>
    <el-drawer
      :model-value="dialogVisible"
      @update:model-value="handleClose"
      title="工资条详情"
      size="50%"
      :close-on-click-modal="true"
      :destroy-on-close="true"
      direction="rtl"
    >
      <div class="main-container">
        <div class="group-warp">
          <div class="title">{{ entity.fullYearMonth }}工资条</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="月份">{{ entity.fullYearMonth }}</el-descriptions-item>
            <el-descriptions-item label="工号">{{ entity.employeeId }}</el-descriptions-item>
            <el-descriptions-item label="姓名">{{ entity.employeeName }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ entity.mobileNo }}</el-descriptions-item>
            <el-descriptions-item label="工资">{{ entity.salary }}</el-descriptions-item>
            <el-descriptions-item label="出勤天数">{{ entity.attendanceDays }}</el-descriptions-item>
            <el-descriptions-item label="出勤工资">{{ entity.attendanceSalary }}</el-descriptions-item>
            <el-descriptions-item label="通讯费">{{ entity.communicationFees }}</el-descriptions-item>
            <el-descriptions-item label="加班费">{{ entity.overtimePay }}</el-descriptions-item>
            <el-descriptions-item label="岗位补贴">{{ entity.jobSubsidies }}</el-descriptions-item>
            <el-descriptions-item label="全勤奖">{{ entity.fullAttendanceBonus }}</el-descriptions-item>
            <el-descriptions-item label="扣餐费">{{ entity.mealExpenses }}</el-descriptions-item>
            <el-descriptions-item label="房补">{{ entity.housingSupplement }}</el-descriptions-item>
            <el-descriptions-item label="补发">{{ entity.supplementFees }}</el-descriptions-item>
            <el-descriptions-item label="扣保险">{{ entity.insurancePremiumExpenses }}</el-descriptions-item>
            <el-descriptions-item label="扣罚">{{ entity.penaltyDeductionExpenses }}</el-descriptions-item>
            <el-descriptions-item label="扣保证金">{{ entity.marginExpenses }}</el-descriptions-item>
            <el-descriptions-item label="退回保证金">{{ entity.refundOfDeposit }}</el-descriptions-item>
            <el-descriptions-item label="应发工资">{{ entity.salariesPayable }}</el-descriptions-item>
            <el-descriptions-item label="安排签署日期">{{ entity.arrangeSigningDate }}</el-descriptions-item>
            <el-descriptions-item label="发送时间">{{ entity.msmSendTime }}</el-descriptions-item>
            <el-descriptions-item label="签署时间">{{ entity.signedTime }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="group-warp">
          <div class="title">签名</div>
          <div class="img-wrap">
            <el-image
              v-if="imagesArray.length > 0"
              :src="imagesArray[0]"
              fit="cover"
              @click="showImage(0)"
              class="img"
            />
            <el-empty v-else description="暂无签名" />
          </div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatDate } from '@/utils/formatTime'

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:dialogVisible'])

const { t: $t } = useI18n()

const entity = reactive({
  fullYearMonth: '',
  employeeId: '',
  employeeName: '',
  mobileNo: '',
  salary: '',
  attendanceDays: '',
  attendanceSalary: '',
  communicationFees: '',
  overtimePay: '',
  jobSubsidies: '',
  fullAttendanceBonus: '',
  mealExpenses: '',
  housingSupplement: '',
  supplementFees: '',
  insurancePremiumExpenses: '',
  penaltyDeductionExpenses: '',
  marginExpenses: '',
  refundOfDeposit: '',
  salariesPayable: '',
  arrangeSigningDate: '',
  msmSendTime: '',
  signedTime: '',
  signatureUrl: ''
})

const imagesArray = ref([])

watch(() => props.dialogVisible, (newVal) => {
  if (!newVal) {
    resetForm()
  }
})

const setEntity = (data) => {
  // 深拷贝数据避免修改原对象
  const formattedData = JSON.parse(JSON.stringify(data))
  
  // 格式化时间戳字段
  if (formattedData.msmSendTime) {
    formattedData.msmSendTime = formatDate(new Date(formattedData.msmSendTime))
  }
  if (formattedData.signedTime) {
    formattedData.signedTime = formatDate(new Date(formattedData.signedTime))
  }
  
  Object.assign(entity, formattedData)
  
  if (formattedData.signatureUrl) {
    imagesArray.value = [formattedData.signatureUrl]
  } else {
    imagesArray.value = []
  }
}

const resetForm = () => {
  Object.assign(entity, {
    fullYearMonth: '',
    employeeId: '',
    employeeName: '',
    mobileNo: '',
    salary: '',
    attendanceDays: '',
    attendanceSalary: '',
    communicationFees: '',
    overtimePay: '',
    jobSubsidies: '',
    fullAttendanceBonus: '',
    mealExpenses: '',
    housingSupplement: '',
    supplementFees: '',
    insurancePremiumExpenses: '',
    penaltyDeductionExpenses: '',
    marginExpenses: '',
    refundOfDeposit: '',
    salariesPayable: '',
    arrangeSigningDate: '',
    msmSendTime: '',
    signedTime: '',
    signatureUrl: ''
  })
  imagesArray.value = []
}

const showImage = (index) => {
  // 这里可以实现图片预览功能
  console.log('预览图片:', imagesArray.value[index])
}

const handleClose = () => {
  emit('update:dialogVisible', false)
}

// 暴露方法给父组件
defineExpose({
  setEntity
})
</script>

<style lang="scss" scoped>
.main-container {
  padding: 20px;
}

.group-warp {
  margin-bottom: 20px;
}

.title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.img-wrap {
  margin-top: 10px;
  .img {
    width: 200px;
    height: 100px;
    cursor: pointer;
    border: 1px solid #eee;
    border-radius: 4px;
  }
}
</style>