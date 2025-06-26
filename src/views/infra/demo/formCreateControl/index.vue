<template>
  <ContentWrap>
    <div class="mb-20px">
      <el-alert
        title="FormCreate 组件联动示例"
        type="info"
        description="演示 FormCreate 中各种组件联动的使用方法，包括显示/隐藏、禁用/启用、选项联动等"
        show-icon
        :closable="false"
      />
    </div>

    <el-tabs v-model="activeTab" type="border-card">
      <!-- 基础联动示例 -->
      <el-tab-pane label="基础联动" name="basic">
        <div class="demo-container">
          <h3>基础显示/隐藏联动</h3>
          <p class="demo-desc">根据选择的值控制其他组件的显示和隐藏</p>

          <form-create
            v-model="basicForm.value"
            v-model:api="basicForm.api"
            :rule="basicForm.rule"
            :option="basicForm.option"
          />

          <div class="form-data">
            <h4>表单数据：</h4>
            <pre>{{ JSON.stringify(basicForm.value, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- 禁用联动示例 -->
      <el-tab-pane label="禁用联动" name="disabled">
        <div class="demo-container">
          <h3>组件禁用/启用联动</h3>
          <p class="demo-desc">根据条件动态禁用或启用表单组件</p>

          <form-create
            v-model="disabledForm.value"
            v-model:api="disabledForm.api"
            :rule="disabledForm.rule"
            :option="disabledForm.option"
          />

          <div class="form-data">
            <h4>表单数据：</h4>
            <pre>{{ JSON.stringify(disabledForm.value, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- 选项联动示例 -->
      <el-tab-pane label="选项联动" name="options">
        <div class="demo-container">
          <h3>下拉选项联动</h3>
          <p class="demo-desc">省市区三级联动，根据上级选择动态更新下级选项</p>

          <form-create
            v-model="optionsForm.value"
            v-model:api="optionsForm.api"
            :rule="optionsForm.rule"
            :option="optionsForm.option"
          />

          <div class="form-data">
            <h4>表单数据：</h4>
            <pre>{{ JSON.stringify(optionsForm.value, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- 复杂联动示例 -->
      <el-tab-pane label="复杂联动" name="complex">
        <div class="demo-container">
          <h3>复杂业务联动</h3>
          <p class="demo-desc">模拟真实业务场景的复杂联动逻辑</p>

          <form-create
            v-model="complexForm.value"
            v-model:api="complexForm.api"
            :rule="complexForm.rule"
            :option="complexForm.option"
          />

          <div class="form-data">
            <h4>表单数据：</h4>
            <pre>{{ JSON.stringify(complexForm.value, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- 动态规则示例 -->
      <el-tab-pane label="动态规则" name="dynamic">
        <div class="demo-container">
          <h3>动态添加/删除组件</h3>
          <p class="demo-desc">根据用户操作动态添加或删除表单组件</p>

          <form-create
            v-model="dynamicForm.value"
            v-model:api="dynamicForm.api"
            :rule="dynamicForm.rule"
            :option="dynamicForm.option"
          />

          <div class="mt-20px">
            <el-button type="primary" @click="addField">添加字段</el-button>
            <el-button type="danger" @click="removeField">删除字段</el-button>
          </div>

          <div class="form-data">
            <h4>表单数据：</h4>
            <pre>{{ JSON.stringify(dynamicForm.value, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </ContentWrap>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

defineOptions({ name: 'FormCreateControlDemo' })

const activeTab = ref('basic')

// 基础联动表单
const basicForm = reactive({
  value: {},
  api: null,
  option: {
    form: {
      labelWidth: '120px'
    }
  },
  rule: [
    {
      type: 'radio',
      field: 'userType',
      title: '用户类型',
      value: 'personal',
      options: [
        { label: '个人用户', value: 'personal' },
        { label: '企业用户', value: 'enterprise' }
      ],
      control: [
        {
          value: 'personal',
          condition: '==',
          method: 'hidden',
          rule: ['companyName', 'businessLicense']
        },
        {
          value: 'enterprise',
          condition: '==',
          method: 'hidden',
          rule: ['idCard']
        }
      ]
    },
    {
      type: 'input',
      field: 'userName',
      title: '用户名',
      props: {
        placeholder: '请输入用户名'
      }
    },
    {
      type: 'input',
      field: 'idCard',
      title: '身份证号',
      props: {
        placeholder: '请输入身份证号'
      }
    },
    {
      type: 'input',
      field: 'companyName',
      title: '公司名称',
      props: {
        placeholder: '请输入公司名称'
      }
    },
    {
      type: 'input',
      field: 'businessLicense',
      title: '营业执照号',
      props: {
        placeholder: '请输入营业执照号'
      }
    }
  ]
})

// 禁用联动表单
const disabledForm = reactive({
  value: {},
  api: null,
  option: {
    form: {
      labelWidth: '120px'
    }
  },
  rule: [
    {
      type: 'switch',
      field: 'enableEdit',
      title: '启用编辑',
      value: false,
      control: [
        {
          value: false,
          condition: '==',
          method: 'disabled',
          rule: ['name', 'email', 'phone']
        }
      ]
    },
    {
      type: 'input',
      field: 'name',
      title: '姓名',
      value: '张三',
      props: {
        placeholder: '请输入姓名'
      }
    },
    {
      type: 'input',
      field: 'email',
      title: '邮箱',
      value: 'zhangsan@example.com',
      props: {
        placeholder: '请输入邮箱'
      }
    },
    {
      type: 'input',
      field: 'phone',
      title: '手机号',
      value: '13800138000',
      props: {
        placeholder: '请输入手机号'
      }
    }
  ]
})

// 选项联动表单
const optionsForm = reactive({
  value: {},
  api: null,
  option: {
    form: {
      labelWidth: '120px'
    }
  },
  rule: [
    {
      type: 'select',
      field: 'province',
      title: '省份',
      options: [
        { label: '广东省', value: 'guangdong' },
        { label: '江苏省', value: 'jiangsu' },
        { label: '浙江省', value: 'zhejiang' }
      ],
      control: [
        {
          value: 'guangdong',
          condition: '==',
          method: 'replaceOptions',
          rule: ['city'],
          options: [
            { label: '广州市', value: 'guangzhou' },
            { label: '深圳市', value: 'shenzhen' },
            { label: '珠海市', value: 'zhuhai' }
          ]
        },
        {
          value: 'jiangsu',
          condition: '==',
          method: 'replaceOptions',
          rule: ['city'],
          options: [
            { label: '南京市', value: 'nanjing' },
            { label: '苏州市', value: 'suzhou' },
            { label: '无锡市', value: 'wuxi' }
          ]
        },
        {
          value: 'zhejiang',
          condition: '==',
          method: 'replaceOptions',
          rule: ['city'],
          options: [
            { label: '杭州市', value: 'hangzhou' },
            { label: '宁波市', value: 'ningbo' },
            { label: '温州市', value: 'wenzhou' }
          ]
        }
      ]
    },
    {
      type: 'select',
      field: 'city',
      title: '城市',
      options: [],
      control: [
        {
          value: 'guangzhou',
          condition: '==',
          method: 'replaceOptions',
          rule: ['district'],
          options: [
            { label: '天河区', value: 'tianhe' },
            { label: '越秀区', value: 'yuexiu' },
            { label: '海珠区', value: 'haizhu' }
          ]
        },
        {
          value: 'shenzhen',
          condition: '==',
          method: 'replaceOptions',
          rule: ['district'],
          options: [
            { label: '南山区', value: 'nanshan' },
            { label: '福田区', value: 'futian' },
            { label: '罗湖区', value: 'luohu' }
          ]
        },
        {
          value: 'hangzhou',
          condition: '==',
          method: 'replaceOptions',
          rule: ['district'],
          options: [
            { label: '西湖区', value: 'xihu' },
            { label: '拱墅区', value: 'gongshu' },
            { label: '江干区', value: 'jianggan' }
          ]
        }
      ]
    },
    {
      type: 'select',
      field: 'district',
      title: '区县',
      options: []
    }
  ]
})

// 复杂联动表单
const complexForm = reactive({
  value: {},
  api: null,
  option: {
    form: {
      labelWidth: '120px'
    }
  },
  rule: [
    {
      type: 'select',
      field: 'orderType',
      title: '订单类型',
      options: [
        { label: '普通订单', value: 'normal' },
        { label: '预售订单', value: 'presale' },
        { label: '定制订单', value: 'custom' }
      ],
      control: [
        {
          value: 'presale',
          condition: '==',
          method: 'display',
          rule: ['presaleDate', 'deposit']
        },
        {
          value: 'custom',
          condition: '==',
          method: 'display',
          rule: ['customRequirement', 'designFee']
        },
        {
          value: 'normal',
          condition: '==',
          method: 'hidden',
          rule: ['presaleDate', 'deposit', 'customRequirement', 'designFee']
        }
      ]
    },
    {
      type: 'input',
      field: 'productName',
      title: '产品名称',
      props: {
        placeholder: '请输入产品名称'
      }
    },
    {
      type: 'inputNumber',
      field: 'quantity',
      title: '数量',
      value: 1,
      props: {
        min: 1,
        max: 999
      }
    },
    {
      type: 'inputNumber',
      field: 'price',
      title: '单价',
      props: {
        min: 0,
        precision: 2
      }
    },
    {
      type: 'datePicker',
      field: 'presaleDate',
      title: '预售日期',
      props: {
        type: 'date',
        placeholder: '请选择预售日期'
      }
    },
    {
      type: 'inputNumber',
      field: 'deposit',
      title: '定金',
      props: {
        min: 0,
        precision: 2
      }
    },
    {
      type: 'input',
      field: 'customRequirement',
      title: '定制需求',
      props: {
        type: 'textarea',
        rows: 3,
        placeholder: '请描述定制需求'
      }
    },
    {
      type: 'inputNumber',
      field: 'designFee',
      title: '设计费',
      props: {
        min: 0,
        precision: 2
      }
    }
  ]
})

// 动态表单
const dynamicForm = reactive({
  value: {},
  api: null,
  option: {
    form: {
      labelWidth: '120px'
    }
  },
  rule: [
    {
      type: 'input',
      field: 'name',
      title: '姓名',
      props: {
        placeholder: '请输入姓名'
      }
    },
    {
      type: 'input',
      field: 'email',
      title: '邮箱',
      props: {
        placeholder: '请输入邮箱'
      }
    }
  ]
})

// 动态字段计数器
let fieldCounter = 0

// 添加字段
const addField = () => {
  fieldCounter++
  const newField = {
    type: 'input',
    field: `dynamicField${fieldCounter}`,
    title: `动态字段${fieldCounter}`,
    props: {
      placeholder: `请输入动态字段${fieldCounter}`
    }
  }

  if (dynamicForm.api) {
    dynamicForm.api.append(newField)
  } else {
    dynamicForm.rule.push(newField)
  }
}

// 删除字段
const removeField = () => {
  if (fieldCounter > 0) {
    const fieldToRemove = `dynamicField${fieldCounter}`

    if (dynamicForm.api) {
      dynamicForm.api.removeField(fieldToRemove)
    } else {
      const index = dynamicForm.rule.findIndex((item) => item.field === fieldToRemove)
      if (index > -1) {
        dynamicForm.rule.splice(index, 1)
      }
    }

    fieldCounter--
  }
}
</script>

<style scoped>
.demo-container {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 20px;
}

.demo-container h3 {
  margin: 0 0 10px 0;
  color: #303133;
  font-size: 18px;
  font-weight: 600;
}

.demo-desc {
  margin: 0 0 20px 0;
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

.form-data {
  margin-top: 30px;
  padding: 15px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.form-data h4 {
  margin: 0 0 10px 0;
  color: #303133;
  font-size: 14px;
  font-weight: 600;
}

.form-data pre {
  margin: 0;
  padding: 10px;
  background: #f5f7fa;
  border-radius: 4px;
  font-size: 12px;
  color: #606266;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}

:deep(.el-tabs__content) {
  padding: 0;
}

:deep(.el-tab-pane) {
  padding: 20px;
}
</style>
