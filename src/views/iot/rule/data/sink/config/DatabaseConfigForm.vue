<template>
  <el-form-item label="数据库地址" prop="config.url">
    <el-input v-model="jdbcUrl" placeholder="请输入数据库地址（如：localhost:3306/ruoyi-vue-pro）">
      <template #prepend>
        <el-select v-model="dbType" placeholder="Select" style="width: 115px">
          <el-option label="MySQL" value="mysql" />
          <el-option label="PostgreSQL" value="postgresql" />
        </el-select>
      </template>
    </el-input>
  </el-form-item>
  <el-form-item label="用户名" prop="config.username">
    <el-input v-model="config.username" placeholder="请输入数据库用户名" />
  </el-form-item>
  <el-form-item label="密码" prop="config.password">
    <el-input v-model="config.password" type="password" placeholder="请输入数据库密码" show-password />
  </el-form-item>
  <el-form-item label="目标表名" prop="config.tableName">
    <el-input 
      v-model="config.tableName" 
      placeholder="请输入目标表名（如：iot_device_data）"
      @blur="validateTableName"
    >
      <template #append>
        <el-button 
          @click="handleAutoCreateTable" 
          :loading="createTableLoading" 
          :disabled="!canAutoCreateTable"
          :title="canAutoCreateTableTip"
        >
          自动建表
        </el-button>
      </template>
    </el-input>
    <div v-if="tableNameError" class="form-error">{{ tableNameError }}</div>
    <div v-else class="form-tip">如果配置了字段映射，可点击“自动建表”根据字段映射自动创建数据库表</div>
  </el-form-item>
  <el-form-item label="字段映射" prop="config.fieldMapping">
    <div class="flex items-center mb-2">
      <el-button 
        @click="handleSyncTableStructure" 
        type="warning" 
        plain 
        size="small"
        :loading="syncTableLoading"
        :disabled="!canSyncTableStructure"
        :title="syncTableStructureTip"
      >
        同步表结构
      </el-button>
      <span class="ml-2 text-xs text-gray-500">根据字段映射自动添加数据库表的列</span>
    </div>
    <key-value-editor 
      v-model="config.fieldMapping" 
      add-button-text="添加字段映射"
      key-placeholder="设备消息字段"
      value-placeholder="数据库列名"
    />
    <div class="form-tip">可选配置。如果不配置，将使用设备消息中的字段名作为数据库列名</div>
  </el-form-item>
  <el-form-item label="保存元数据" prop="config.saveMetadata">
    <el-switch v-model="config.saveMetadata" />
    <div class="form-tip">
      启用后会自动保存设备元数据：device_id（设备ID）、tenant_id（租户ID）、report_time（上报时间）
    </div>
  </el-form-item>
</template>

<script lang="ts" setup>
import { DatabaseConfig, IotDataSinkTypeEnum, DataSinkApi } from '@/api/iot/rule/data/sink'
import { useVModel } from '@vueuse/core'
import { isEmpty } from '@/utils/is'
import KeyValueEditor from './components/KeyValueEditor.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

defineOptions({ name: 'DatabaseConfigForm' })

const props = defineProps<{
  modelValue: any
}>()
const emit = defineEmits(['update:modelValue'])
const config = useVModel(props, 'modelValue', emit) as Ref<DatabaseConfig>

/** 数据库类型 */
const dbType = ref('mysql')
const jdbcUrl = ref('')
const createTableLoading = ref(false)
const syncTableLoading = ref(false)
const tableNameError = ref('')

/**
 * 验证标识符（表名、列名）是否合法
 * 只允许字母、数字、下划线，且不能以数字开头
 */
const validateIdentifier = (identifier: string, fieldName: string): { valid: boolean; message?: string } => {
  if (!identifier) {
    return { valid: false, message: `${fieldName}不能为空` }
  }
  
  // 长度限制
  if (identifier.length > 64) {
    return { valid: false, message: `${fieldName}长度不能超过 64 个字符` }
  }
  
  // 只允许字母、数字、下划线，且不能以数字开头
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(identifier)) {
    return { valid: false, message: `${fieldName}只能包含字母、数字、下划线，且不能以数字开头` }
  }
  
  // 防止 SQL 关键字
  const sqlKeywords = [
    'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'DROP', 'CREATE', 'ALTER', 'TRUNCATE',
    'GRANT', 'REVOKE', 'EXEC', 'EXECUTE', 'UNION', 'WHERE', 'AND', 'OR', 'NOT',
    'TABLE', 'DATABASE', 'SCHEMA', 'INDEX', 'VIEW', 'PROCEDURE', 'FUNCTION'
  ]
  if (sqlKeywords.includes(identifier.toUpperCase())) {
    return { valid: false, message: `${fieldName}不能使用 SQL 关键字` }
  }
  
  return { valid: true }
}

/** 验证表名 */
const validateTableName = () => {
  if (!config.value.tableName) {
    tableNameError.value = ''
    return
  }
  
  const validation = validateIdentifier(config.value.tableName, '表名')
  tableNameError.value = validation.valid ? '' : validation.message || ''
}

/** 判断是否可以自动建表 */
const canAutoCreateTable = computed(() => {
  return config.value.tableName && 
         config.value.url && 
         config.value.username &&
         !isEmpty(config.value.fieldMapping)  // 必须有字段映射才能建表
})

/** 自动建表提示 */
const canAutoCreateTableTip = computed(() => {
  if (!config.value.tableName) return '请先填写表名'
  if (!config.value.url) return '请先填写数据库连接信息'
  if (!config.value.username) return '请先填写数据库用户名'
  if (isEmpty(config.value.fieldMapping)) return '请先配置字段映射'
  return '点击自动创建数据库表'
})

/** 判断是否可以同步表结构 */
const canSyncTableStructure = computed(() => {
  return config.value.tableName && 
         config.value.url && 
         config.value.username &&
         !isEmpty(config.value.fieldMapping)
})

/** 同步表结构提示 */
const syncTableStructureTip = computed(() => {
  if (!config.value.tableName) return '请先填写表名'
  if (!config.value.url) return '请先填写数据库连接信息'
  if (!config.value.username) return '请先填写数据库用户名'
  if (isEmpty(config.value.fieldMapping)) return '请先配置字段映射'
  return '点击同步数据库表结构，根据字段映射自动添加新列'
})

/** 完整的 JDBC URL */
const fullJdbcUrl = computed(() => {
  if (!jdbcUrl.value) return ''
  const urlParams = 'useSSL=false&serverTimezone=Asia/Shanghai&characterEncoding=utf8'
  if (dbType.value === 'mysql') {
    return `jdbc:mysql://${jdbcUrl.value}?${urlParams}`
  } else if (dbType.value === 'postgresql') {
    return `jdbc:postgresql://${jdbcUrl.value}`
  }
  return jdbcUrl.value
})

/** 数据库驱动类名 */
const driverClassName = computed(() => {
  if (dbType.value === 'mysql') {
    return 'com.mysql.cj.jdbc.Driver'
  } else if (dbType.value === 'postgresql') {
    return 'org.postgresql.Driver'
  }
  return ''
})

/** 自动创建数据库表 */
const handleAutoCreateTable = async () => {
  if (!canAutoCreateTable.value) {
    ElMessage.warning('请先完善数据库连接信息、表名和字段映射')
    return
  }
  
  // 验证表名
  const tableNameValidation = validateIdentifier(config.value.tableName, '表名')
  if (!tableNameValidation.valid) {
    ElMessage.error(tableNameValidation.message)
    return
  }
  
  // 验证所有列名
  if (config.value.fieldMapping) {
    for (const [key, columnName] of Object.entries(config.value.fieldMapping)) {
      const validation = validateIdentifier(columnName, `列名 "${columnName}"`)
      if (!validation.valid) {
        ElMessage.error(validation.message)
        return
      }
    }
  }

  try {
    await ElMessageBox.confirm(
      `确定要在数据库中创建表 "${config.value.tableName}" 吗？`,
      '确认创建',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    createTableLoading.value = true
    await DataSinkApi.autoCreateTable({
      url: config.value.url,
      username: config.value.username,
      password: config.value.password,
      driverClassName: config.value.driverClassName,
      tableName: config.value.tableName,
      fieldMapping: config.value.fieldMapping,
      saveMetadata: config.value.saveMetadata
    })
    
    ElMessage.success('数据库表创建成功')
  } catch (error: any) {
    if (error !== 'cancel') {
      console.error('创建表失败:', error)
      ElMessage.error(error.message || '创建表失败，请检查数据库连接和权限')
    }
  } finally {
    createTableLoading.value = false
  }
}

/** 同步数据库表结构 */
const handleSyncTableStructure = async () => {
  if (!canSyncTableStructure.value) {
    ElMessage.warning('请先完善数据库连接信息、表名和字段映射')
    return
  }
  
  // 验证表名
  const tableNameValidation = validateIdentifier(config.value.tableName, '表名')
  if (!tableNameValidation.valid) {
    ElMessage.error(tableNameValidation.message)
    return
  }
  
  // 验证所有列名
  if (config.value.fieldMapping) {
    for (const [key, columnName] of Object.entries(config.value.fieldMapping)) {
      const validation = validateIdentifier(columnName, `列名 "${columnName}"`)
      if (!validation.valid) {
        ElMessage.error(validation.message)
        return
      }
    }
  }

  try {
    await ElMessageBox.confirm(
      `确定要同步表 "${config.value.tableName}" 的结构吗？

此操作将会：
✅ 添加字段映射中新增的列
❌ 删除不在字段映射中的列（系统列除外）
⚠️  删除列会导致数据丢失，请谨慎操作！

系统列（不会删除）：
- id, create_time
- device_id, tenant_id, report_time（如果启用保存元数据）`,
      '确认同步',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: false
      }
    )

    syncTableLoading.value = true
    await DataSinkApi.syncTableStructure({
      url: config.value.url,
      username: config.value.username,
      password: config.value.password,
      driverClassName: config.value.driverClassName,
      tableName: config.value.tableName,
      fieldMapping: config.value.fieldMapping,
      saveMetadata: config.value.saveMetadata
    })
    
    ElMessage.success('数据库表结构同步成功')
  } catch (error: any) {
    if (error !== 'cancel') {
      console.error('同步表结构失败:', error)
      ElMessage.error(error.message || '同步表结构失败，请检查数据库连接和权限')
    }
  } finally {
    syncTableLoading.value = false
  }
}

/** 监听数据库类型和地址变化 */
watch([dbType, jdbcUrl], () => {
  config.value.url = fullJdbcUrl.value
  config.value.driverClassName = driverClassName.value
})

/** 组件初始化 */
onMounted(() => {
  if (!isEmpty(config.value)) {
    // 初始化 JDBC URL
    if (config.value.url) {
      if (config.value.url.startsWith('jdbc:mysql://')) {
        dbType.value = 'mysql'
        const url = config.value.url.substring(13)
        const questionMarkIndex = url.indexOf('?')
        jdbcUrl.value = questionMarkIndex > 0 ? url.substring(0, questionMarkIndex) : url
      } else if (config.value.url.startsWith('jdbc:postgresql://')) {
        dbType.value = 'postgresql'
        jdbcUrl.value = config.value.url.substring(18)
      } else {
        jdbcUrl.value = config.value.url
      }
    }
    return
  }

  config.value = {
    type: IotDataSinkTypeEnum.DATABASE + '', // 序列化成对应类型时使用
    url: '',
    username: '',
    password: '',
    driverClassName: 'com.mysql.cj.jdbc.Driver',
    tableName: '',
    fieldMapping: {},
    saveMetadata: true
  }
})
</script>

<style lang="scss" scoped>
.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.form-error {
  font-size: 12px;
  color: #f56c6c;
  margin-top: 5px;
}
</style>
