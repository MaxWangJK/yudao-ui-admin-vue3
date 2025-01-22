interface AccordionItem {
  title: string;
  type: 'form' | 'text';
  content: FormItem[] | string;
}

interface FormItem {
  label: string;
  type: 'text' | 'select';
  value: string;
  options?: { label: string; value: string; }[];
}

export const accordionData: AccordionItem[] = [
  {
    title: '基本设置',
    type: 'form',
    content: [
      {
        label: '名称',
        type: 'text',
        value: ''
      },
      {
        label: '类型',
        type: 'select',
        value: '',
        options: [
          { label: '类型1', value: 'type1' },
          { label: '类型2', value: 'type2' }
        ]
      }
    ]
  },
  {
    title: '高级设置',
    type: 'form',
    content: [
      {
        label: '配置项',
        type: 'text',
        value: ''
      }
    ]
  },
  {
    title: '其他信息',
    type: 'text',
    content: '这是一些其他信息的描述文本'
  }
] 