import { generateUUID } from '@/utils'
import { localeProps, makeRequiredRule } from '@/components/FormCreate/src/utils'
import { selectRule } from '@/components/FormCreate/src/config/selectRule'
import { cloneDeep } from 'lodash-es'

/**
 * 部门树选择器规则，如果规则使用到动态数据则需要单独配置不能使用 useSelectRule
 */
export const useDeptTreeSelectRule = () => {
  const label = '部门树选择'
  const name = 'DeptTreeSelect'
  const event = ['click','change','visibleChange','clear','blur','focus']
  const rules = cloneDeep(selectRule)
  return {
    icon: 'icon-doc-text',
    label,
    name,
    event: event,
    rule() {
      return {
        type: name,
        field: generateUUID(),
        title: label,
        info: '',
        $required: false
      }
    },
    props(_, { t }) {
      return localeProps(t, name + '.props', [
        makeRequiredRule(),
        { type: 'switch', field: 'showCheckbox', title: '是否显示复选框' },
        ...rules
      ])
    }
  }
}
