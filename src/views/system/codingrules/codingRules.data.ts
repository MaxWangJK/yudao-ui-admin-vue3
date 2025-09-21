import type { CrudSchema } from '@/hooks/web/useCrudSchemas'
import { dateFormatter } from '@/utils/formatTime'

// 表单校验
export const rules = reactive({
  code: [required],
  name: [required],
})

// CrudSchema https://doc.iocoder.cn/vue3/crud-schema/
const crudSchemas = reactive<CrudSchema[]>([
  {
    label: 'id',
    field: 'id',
    isForm: false,
    isTable: false
  },
  {
    label: '规则编码',
    field: 'code',
    isSearch: true,
  },
  {
    label: '名称',
    field: 'name',
    isSearch: true,
  },
  {
    label: '描述',
    field: 'remark',
    isSearch: true,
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
    label: '操作',
    field: 'action',
    isForm: false,
    width: 220
  }
])
export const { allSchemas } = useCrudSchemas(crudSchemas)
