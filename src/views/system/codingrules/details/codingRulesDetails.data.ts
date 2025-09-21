import type { CrudSchema } from '@/hooks/web/useCrudSchemas'
import { dateFormatter } from '@/utils/formatTime'

// 表单校验
export const rules = reactive({
  ruleId: [required],
  orderNum: [required],
  type: [required],
})

// CrudSchema https://doc.iocoder.cn/vue3/crud-schema/
const crudSchemas = reactive<CrudSchema[]>([
  {
    label: 'id',
    field: 'id',
    isForm: false,
    isTable: false,
  },
  {
    label: '编码规则头id',
    field: 'ruleId',
    isSearch: false,
    isTable: false,
    isForm: false
  },
  {
    label: '序号',
    field: 'orderNum',
    isSearch: false,
    form: {
      component: 'InputNumber',
      value: 0
    },
  },
  {
    label: '类型',
    field: 'type',
    isSearch: false,
    dictType: DICT_TYPE.CODING_RULES_TYPE
  },
  {
    label: '设置值',
    field: 'value',
    isSearch: false,
  },
  {
    label: '长度',
    field: 'len',
    isSearch: false,
    form: {
      component: 'InputNumber',
      value: 0
    },
  },
  {
    label: '起始值',
    field: 'initial',
    isSearch: false,
    form: {
      component: 'InputNumber',
      value: 0
    },
  },
  {
    label: '步长',
    field: 'stepSize',
    isSearch: false,
    form: {
      component: 'InputNumber',
      value: 0
    },
  },
  {
    label: '补位符',
    field: 'fillKey',
    isSearch: false,
  },
  {
    label: '备注',
    field: 'remark',
    isSearch: false,
    form: {
      component: 'Input',
      componentProps: {
        type: 'textarea',
        rows: 3
      },
      colProps: {
        span: 24
      }
    }
  },
  {
    label: '创建时间',
    field: 'createTime',
    formatter: dateFormatter,
    isSearch: false,
    search: {
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        type: 'daterange',
        defaultTime: [new Date('1 00:00:00'), new Date('1 23:59:59')]
      }
    },
    isForm: false,
  },
  {
    label: '删除时间',
    field: 'deletedTime',
    formatter: dateFormatter,
    isSearch: false,
    isForm: false,
    search: {
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        type: 'daterange',
        defaultTime: [new Date('1 00:00:00'), new Date('1 23:59:59')]
      }
    },
    form: {
      component: 'DatePicker',
      componentProps: {
        type: 'datetime',
        valueFormat: 'x'
      }
    },
  },
  {
    label: '操作',
    field: 'action',
    isForm: false
  }
])
export const { allSchemas } = useCrudSchemas(crudSchemas)
