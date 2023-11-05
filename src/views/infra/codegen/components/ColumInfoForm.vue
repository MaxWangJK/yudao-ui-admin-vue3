<template>
  <el-table
    ref="dragTable"
    :data="formData"
    :max-height="tableHeight"
    row-key="columnId"
    style="margin-bottom: 10px"
  >
    <el-table-column
      label="序号"
      type="index"
      min-width="60px"
      class-name="allowDrag"
      align="center"
      fixed
    />
    <el-table-column
      :show-overflow-tooltip="true"
      label="字段列名"
      min-width="150px"
      prop="columnName"
      fixed
    />
    <el-table-column label="字段描述" min-width="150px" fixed>
      <template #default="scope">
        <el-input v-model="scope.row.columnComment" />
      </template>
    </el-table-column>
    <el-table-column
      :show-overflow-tooltip="true"
      label="物理类型"
      min-width="130px"
      prop="dataType"
    />
    <el-table-column label="Java类型" min-width="150px">
      <template #default="scope">
        <el-select v-model="scope.row.javaType">
          <el-option label="Long" value="Long" />
          <el-option label="String" value="String" />
          <el-option label="Integer" value="Integer" />
          <el-option label="Double" value="Double" />
          <el-option label="BigDecimal" value="BigDecimal" />
          <el-option label="LocalDateTime" value="LocalDateTime" />
          <el-option label="Boolean" value="Boolean" />
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="java属性" min-width="150px">
      <template #default="scope">
        <el-input v-model="scope.row.javaField" />
      </template>
    </el-table-column>
    <el-table-column label="插入" min-width="60px" align="center">
      <template #default="scope">
        <el-checkbox v-model="scope.row.createOperation" false-label="false" true-label="true" />
      </template>
    </el-table-column>
    <el-table-column label="编辑" min-width="60px" align="center">
      <template #default="scope">
        <el-checkbox v-model="scope.row.updateOperation" false-label="false" true-label="true" />
      </template>
    </el-table-column>
    <el-table-column label="列表" min-width="60px" align="center">
      <template #default="scope">
        <el-checkbox
          v-model="scope.row.listOperationResult"
          false-label="false"
          true-label="true"
        />
      </template>
    </el-table-column>
    <el-table-column label="查询" min-width="60px" align="center">
      <template #default="scope">
        <el-checkbox v-model="scope.row.listOperation" false-label="false" true-label="true" />
      </template>
    </el-table-column>
    <el-table-column label="查询方式" min-width="140px">
      <template #default="scope">
        <el-select v-model="scope.row.listOperationCondition">
          <el-option label="=" value="=" />
          <el-option label="!=" value="!=" />
          <el-option label=">" value=">" />
          <el-option label=">=" value=">=" />
          <el-option label="<" value="<>" />
          <el-option label="<=" value="<=" />
          <el-option label="LIKE" value="LIKE" />
          <el-option label="BETWEEN" value="BETWEEN" />
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="允许空" min-width="70px" align="center">
      <template #default="scope">
        <el-checkbox v-model="scope.row.nullable" false-label="false" true-label="true" />
      </template>
    </el-table-column>
    <el-table-column label="显示类型" min-width="130px">
      <template #default="scope">
        <el-select v-model="scope.row.htmlType">
          <el-option label="文本框" value="input" />
          <el-option label="文本域" value="textarea" />
          <el-option label="下拉框" value="select" />
          <el-option label="单选框" value="radio" />
          <el-option label="复选框" value="checkbox" />
          <el-option label="日期控件" value="datetime" />
          <el-option label="图片上传" value="imageUpload" />
          <el-option label="文件上传" value="fileUpload" />
          <el-option label="富文本控件" value="editor" />
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="字典类型" min-width="150px">
      <template #default="scope">
        <el-select
          v-model="scope.row.dictType"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled(scope.row.columnName)"
        >
          <el-option
            v-for="dict in dictOptions"
            :key="dict.id"
            :label="dict.name"
            :value="dict.type"
          />
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="长度" min-width="90px">
      <template #default="scope">
        <el-input
          v-model="scope.row.colLen"
          :disabled="
            (scope.row.dictType != null && scope.row.dictType != '') ||
            isDisabled(scope.row.columnName)
          "
        />
      </template>
    </el-table-column>
    <el-table-column label="校验规则" min-width="180px">
      <template #default="scope">
        <el-cascader
          v-model="scope.row.validateType"
          :options="validateTypeOptions"
          :props="validateTypeProps"
          :style="{ width: '100%' }"
          :show-all-levels="false"
          clearable
          :disabled="isDisabled(scope.row.columnName)"
        />
      </template>
    </el-table-column>
    <el-table-column label="校验参数" title="校验参数（多个以逗号间隔）" min-width="120px">
      <template #default="scope">
        <el-input v-model="scope.row.validateParams" :disabled="isDisabled(scope.row.columnName)" />
      </template>
    </el-table-column>
    <el-table-column label="是否加密" min-width="80px" align="center">
      <template #default="scope">
        <el-checkbox
          v-model="scope.row.crypt"
          false-label="false"
          true-label="true"
          :disabled="isDisabled(scope.row.columnName)"
        />
      </template>
    </el-table-column>
    <el-table-column label="是否脱敏" min-width="80px" align="center">
      <template #default="scope">
        <el-checkbox
          v-model="scope.row.sensitived"
          false-label="false"
          true-label="true"
          :disabled="isDisabled(scope.row.columnName)"
        />
      </template>
    </el-table-column>
    <el-table-column label="脱敏类型" min-width="150px">
      <template #default="scope">
        <el-select
          v-model="scope.row.sensitivedType"
          :disabled="isDisabled(scope.row.columnName)"
          clearable
        >
          <el-option label="电子邮件" value="1" />
          <el-option
            label="银行卡号; 比如：9988002866797031 脱敏之后为 998800********31"
            value="2"
          />
          <el-option label="车牌号;比如：粤A66666 脱敏之后为粤A6***6" value="3" />
          <el-option label="中文名;比如：刘子豪脱敏之后为刘**" value="4" />
          <el-option label="固定电话;比如：01086551122 脱敏之后为 0108*****22" value="5" />
          <el-option
            label="身份证号码;比如：530321199204074611 脱敏之后为 530321**********11"
            value="6"
          />
          <el-option label="手机号;比如：13248765917 脱敏之后为 132****5917" value="7" />
          <el-option label="密码;比如：123456 脱敏之后为 ******" value="8" />
          <!--          <el-option label="滑块;例如：prefixKeep = 1; suffixKeep = 2; replacer = '*'; 原始字符串123456 脱敏后 1***56" value="EMAIL" />-->
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="示例" min-width="150px">
      <template #default="scope">
        <el-input v-model="scope.row.example" />
      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts" setup>
import { PropType } from 'vue'
import * as CodegenApi from '@/api/infra/codegen'
import * as DictDataApi from '@/api/system/dict/dict.type'

defineOptions({ name: 'InfraCodegenColumInfoForm' })

const props = defineProps({
  columns: {
    type: Array as unknown as PropType<CodegenApi.CodegenColumnVO[]>,
    default: () => null
  }
})

const formData = ref<CodegenApi.CodegenColumnVO[]>([])
const tableHeight = document.documentElement.scrollHeight - 350 + 'px'

/** 查询字典下拉列表 */
const dictOptions = ref<DictDataApi.DictTypeVO[]>()
const getDictOptions = async () => {
  dictOptions.value = await DictDataApi.getSimpleDictTypeList()
}

const validateTypeOptions = [
  {
    label: '身份证',
    value: 1,
    id: 100
  },
  {
    label: '邮件',
    value: 2,
    id: 102
  },
  {
    label: '手机',
    value: 3,
    id: 103
  },
  {
    label: '电话',
    value: 4,
    id: 104
  },
  {
    label: '等值',
    value: 5,
    id: 105,
    children: [
      {
        label: '大于等于',
        value: 1,
        id: 106
      },
      {
        label: '小于等于',
        value: 2,
        id: 107
      },
      {
        label: '大于',
        value: 3,
        id: 108
      },
      {
        label: '小于',
        value: 4,
        id: 109
      },
      {
        label: '大于等于小于',
        value: 5,
        id: 110
      },
      {
        label: '大于小于等于',
        value: 6,
        id: 111
      },
      {
        label: '大于小于',
        value: 7,
        id: 112
      },
      {
        label: '大于等于小于等于',
        value: 8,
        id: 113
      }
    ]
  },
  {
    label: '数值',
    value: 6,
    id: 115,
    children: [
      {
        label: '位数(整数位,小数位)',
        value: 1,
        id: 116
      },
      {
        label: '正数',
        value: 2,
        id: 117
      },
      {
        label: '非负数',
        value: 3,
        id: 118
      },
      {
        label: '负数',
        value: 4,
        id: 119
      },
      {
        label: '非正数',
        value: 5,
        id: 120
      }
    ]
  },
  {
    label: '日期',
    value: 7,
    id: 121,
    children: [
      {
        label: '过去的日期',
        value: 1,
        id: 122
      },
      {
        label: '过去或现在的日期',
        value: 2,
        id: 123
      },
      {
        label: '未来的日期',
        value: 3,
        id: 124
      },
      {
        label: '现在或未来的日期',
        value: 4,
        id: 125
      }
    ]
  },
  {
    label: '正则',
    value: 8,
    id: 114
  },
  {
    label: 'URL',
    value: 9,
    id: 126
  },
  {
    label: '函数',
    value: 10,
    id: 127
  }
]
const validateTypeProps = {
  multiple: false
}

/** 关闭按钮 */
const isDisabled = (columnName) => {
  return (
    columnName == 'id' ||
    columnName == 'deleted' ||
    columnName == 'create_time' ||
    columnName == 'creator' ||
    columnName == 'update_time' ||
    columnName == 'updater' ||
    columnName == 'tenant_id'
  )
}

watch(
  () => props.columns,
  (columns) => {
    if (!columns) return
    formData.value = columns
  },
  {
    deep: true,
    immediate: true
  }
)

onMounted(async () => {
  await getDictOptions()
})
</script>
