// 由于缺少jsencrypt依赖，使用简单的Base64编码/解码作为临时替代方案

// 加密 - 使用Base64编码
export const encrypt = (txt: string) => {
  if (!txt) return ''
  try {
    // 使用内置的btoa函数进行Base64编码
    return window.btoa(encodeURIComponent(txt))
  } catch (e) {
    console.error('加密失败', e)
    return ''
  }
}

// 解密 - 使用Base64解码
export const decrypt = (txt: string) => {
  if (!txt) return ''
  try {
    // 使用内置的atob函数进行Base64解码
    return decodeURIComponent(window.atob(txt))
  } catch (e) {
    console.error('解密失败', e)
    return ''
  }
}
