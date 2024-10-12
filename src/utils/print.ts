export interface PrintTargetColumnData {
  value: string
  label: string
  width?: number
}

export interface PrintTargetData {
  column: PrintTargetColumnData[]
  data: object[]
}

/**
 * Table 打印
 *
 * @param target 容器元素 ID 或 数据 （如：{"column":[{"value":"a","label":"啊","width":100},{"value":"b","label":"吧","width":200},{"value":"c","label":"唱","width":300}],"data":[{"a":"啊呀","b":"吧唧","c":"唱歌"},{"a":"天啊","b":"吧啦","c":"唱魂"}]}）
 * @param hideClassAndColumn 隐藏 class 或 列 （如：['print-hide', 8]）
 */
export function printTable(
  target: string | PrintTargetData,
  hideClassAndColumn?: (string | number)[]
) {
  // 打印内容
  // let printColgroup: string = ''
  let printThead: string = ''
  let printTbody: string = ''
  if (typeof target === 'string') {
    const printElement = document.getElementById(target)
    if (printElement) {
      // 提取 table 元素
      // const printColgroupElement = printElement.getElementsByTagName('colgroup')[0]
      const printTheadElement = printElement.getElementsByTagName('thead')[0]
      const printTbodyElement = printElement.getElementsByTagName('tbody')[0]

      // printColgroup = printColgroupElement?.outerHTML
      printThead = printTheadElement?.outerHTML
      printTbody = printTbodyElement?.outerHTML
    }
  } else if (target) {
    // 组装 table 元素
    const columnList: PrintTargetColumnData[] = target.column || []
    const dataList: object[] = target.data || []
    // printColgroup = [
    //   '<colgroup>',
    //   columnList
    //     .map(
    //       (columnItem: PrintTargetColumnData) =>
    //         `<col name="${columnItem.value || ''}" width="${columnItem.width || ''}">`
    //     )
    //     .join(''),
    //   '</colgroup>'
    // ].join('')
    printThead = [
      '<thead>',
      '<tr>',
      columnList
        .map((columnItem: PrintTargetColumnData) => `<th><div>${columnItem.label || ''}</div></th>`)
        .join(''),
      '</tr>',
      '</thead>'
    ].join('')
    printTbody = [
      '<tbody>',
      dataList
        .map(
          (dataItem: object) =>
            `<tr>${columnList.map((columnItem: PrintTargetColumnData) => `<td><div>${dataItem[columnItem.value] || ''}</div></td>`).join('')}</tr>`
        )
        .join(''),
      '</tbody>'
    ].join('')
  }
  const printContent = [
    '<table cellspacing="0" cellpadding="0" border="0">',
    // printColgroup,
    printThead,
    printTbody,
    '</table>'
  ].join('')

  // 隐藏内容
  const hideClassList: string[] = []
  const hideColumnList: string[] = []
  hideClassAndColumn?.forEach((item: string | number) => {
    if (Number.isNaN(Number(item))) {
      hideClassList.push(`.${item}`)
    } else {
      hideColumnList.push(`&:nth-child(${item})`)
    }
  })

  // 空页面
  const printDocumentContent = [
    '<html>',
    '<head>',
    '<meta http-equiv="Content-Type" content="text/html; charset=utf-8">',
    '<style>',
    'body { font-size: 14px; color: #666666; }',
    ' table { width: 100% !important; border-collapse: collapse; border-spacing: 0; }',
    ' th, td { line-height: 20px; padding: 8px 8px; border: 1px solid #cccccc; text-align: left; font-size: 14px; color: #666666; }',
    ' a { color: #666666; text-decoration: none; }',
    // 隐藏 class
    !!hideClassList.length
      ? [' * { ', hideClassList.join(', '), ' { display: none; } }'].join('')
      : '',
    // 隐藏 column
    !!hideColumnList.length
      ? [' col, th, td { ', hideColumnList.join(', '), ' { display: none; } }'].join('')
      : '',
    '</style>',
    '</head>',
    '<body>',
    printContent,
    '</body>',
    '</html>'
  ].join('')

  // 打开新窗口
  const printWindow = window.open('打印窗口', '_blank')
  if (printWindow) {
    // 将内容赋值到新页面
    printWindow.document.write(printDocumentContent)
    printWindow.document.close()
    // 聚焦，不加 focus 在某些情况下打印页面会有问题
    printWindow.focus()
    // 使用 setTimeout 等页面 dom 元素渲染完成后再打印
    const timer = setTimeout(() => {
      clearTimeout(timer)
      // 打印
      printWindow.print()
      // 关闭打印窗口
      printWindow.close()
    }, 500)
  }
}
