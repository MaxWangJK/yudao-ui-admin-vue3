<!-- Modbus 命令详情对话框 -->
<template>
  <Dialog v-model="dialogVisible" title="Modbus 命令详情" width="700px">
    <el-alert
      type="info"
      :closable="false"
      show-icon
      class="mb-4"
    >
      <template #title>
        此命令由系统根据您配置的 Modbus 参数自动生成,可直接用于设备通信
      </template>
    </el-alert>

    <el-descriptions :column="1" border v-loading="loading">
      <!-- 完整数据帧 -->
      <el-descriptions-item label="完整数据帧">
        <div class="flex items-center justify-between">
          <el-tag type="primary" size="large" class="font-mono">
            {{ modbusConfig?.fullFrame || '-' }}
          </el-tag>
          <el-button
            type="primary"
            size="small"
            :icon="CopyDocument"
            @click="copyToClipboard(modbusConfig?.fullFrame)"
          >
            复制
          </el-button>
        </div>
      </el-descriptions-item>

      <!-- CRC 校验码 -->
      <el-descriptions-item label="CRC 校验码">
        <el-tag type="success" class="font-mono">
          {{ modbusConfig?.crcHex || '-' }}
        </el-tag>
      </el-descriptions-item>

      <!-- 功能码 -->
      <el-descriptions-item label="功能码">
        <el-tag type="warning">
          {{ formatFunctionCode(modbusConfig?.functionCode) }}
        </el-tag>
        <span class="ml-2 text-gray-500">{{ getFunctionCodeDesc(modbusConfig?.functionCode) }}</span>
      </el-descriptions-item>

      <!-- 寄存器地址 -->
      <el-descriptions-item label="寄存器地址">
        <el-tag>{{ modbusConfig?.registerAddress ?? '-' }}</el-tag>
        <span class="ml-2 text-gray-500">(十进制)</span>
      </el-descriptions-item>

      <!-- 寄存器数量 -->
      <el-descriptions-item label="寄存器数量">
        <el-tag>{{ modbusConfig?.registerCount ?? '-' }}</el-tag>
      </el-descriptions-item>

      <!-- 字节序 -->
      <el-descriptions-item label="字节序">
        <el-tag :type="modbusConfig?.byteOrder === 'BIG_ENDIAN' ? 'primary' : 'info'">
          {{ getByteOrderLabel(modbusConfig?.byteOrder) }}
        </el-tag>
      </el-descriptions-item>

      <!-- 数据采集模式 -->
      <el-descriptions-item label="数据采集模式">
        <el-tag :type="modbusConfig?.collectionMode === 1 ? 'success' : 'warning'">
          {{ getCollectionModeLabel(modbusConfig?.collectionMode) }}
        </el-tag>
      </el-descriptions-item>

      <!-- 采集频率(仅定时轮询模式) -->
      <el-descriptions-item
        v-if="modbusConfig?.collectionMode === 1"
        label="采集频率"
      >
        <el-tag type="info">
          {{ modbusConfig?.pollingInterval ?? '-' }} 秒
        </el-tag>
      </el-descriptions-item>
    </el-descriptions>

    <template #footer>
      <el-button @click="dialogVisible = false">关闭</el-button>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { CopyDocument } from '@element-plus/icons-vue'
import { ModbusConfig, ThingModelApi } from '@/api/iot/thingmodel'
import { useClipboard } from '@vueuse/core'
import { useMessage } from '@/hooks/web/useMessage'
import { IoTModbusCollectionModeEnum, IoTModbusByteOrderEnum } from '@/views/iot/utils/constants'

defineOptions({ name: 'ThingModelModbusCommandDialog' })

const message = useMessage()
const { copy } = useClipboard()

const dialogVisible = ref(false)
const modbusConfig = ref<ModbusConfig | null>(null)
const loading = ref(false)

/** 打开对话框 */
const open = async (config: ModbusConfig, productId: number) => {
  modbusConfig.value = { ...config }
  dialogVisible.value = true
  
  // 如果 fullFrame 为空,实时生成命令
  if (!config.fullFrame && config.registerAddress !== undefined && config.functionCode) {
    loading.value = true
    try {
      const result = await ThingModelApi.calculateModbusCommand({
        productId: productId,
        registerAddress: config.registerAddress,
        functionCode: config.functionCode,
        registerCount: config.registerCount,
        byteOrder: config.byteOrder
      })
      
      console.log('API 返回结果:', result)
      
      // 更新命令数据
      if (modbusConfig.value && result) {
        modbusConfig.value.fullFrame = result.fullFrame
        modbusConfig.value.crcHex = result.crcHex
      }
    } catch (error: any) {
      console.error('生成 Modbus 命令失败', error)
      message.error('生成命令失败: ' + (error.message || '未知错误'))
    } finally {
      loading.value = false
    }
  }
}

defineExpose({ open })

/** 格式化功能码 */
const formatFunctionCode = (code: number | undefined) => {
  if (code === undefined) return '-'
  return `0x${code.toString(16).toUpperCase().padStart(2, '0')} (${code})`
}

/** 获取功能码描述 */
const getFunctionCodeDesc = (code: number | undefined) => {
  const descriptions: Record<number, string> = {
    1: '读线圈',
    2: '读离散输入',
    3: '读保持寄存器',
    4: '读输入寄存器',
    5: '写单个线圈',
    6: '写单个寄存器',
    15: '写多个线圈',
    16: '写多个寄存器'
  }
  return code !== undefined ? descriptions[code] || '自定义功能码' : ''
}

/** 获取字节序标签 */
const getByteOrderLabel = (byteOrder: string | undefined) => {
  if (!byteOrder) return '-'
  const order = Object.values(IoTModbusByteOrderEnum).find(o => o.value === byteOrder)
  return order ? order.label : byteOrder
}

/** 获取采集模式标签 */
const getCollectionModeLabel = (mode: number | undefined) => {
  if (mode === undefined) return '-'
  const modeEnum = Object.values(IoTModbusCollectionModeEnum).find(m => m.value === mode)
  return modeEnum ? modeEnum.label : mode.toString()
}

/** 复制到剪贴板 */
const copyToClipboard = async (text: string | undefined) => {
  if (!text) {
    message.warning('没有可复制的内容')
    return
  }
  try {
    await copy(text)
    message.success('已复制到剪贴板')
  } catch (error) {
    message.error('复制失败')
  }
}
</script>

<style scoped lang="scss">
.font-mono {
  font-family: 'Courier New', Courier, monospace;
  font-weight: 600;
  letter-spacing: 1px;
}

:deep(.el-descriptions__label) {
  width: 120px;
  font-weight: 600;
}

:deep(.el-tag) {
  font-size: 14px;
}
</style>
