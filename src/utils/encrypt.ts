/**
 * 加密工具函数
 */

/**
 * Base64加密
 * @param str 需要加密的字符串
 * @returns 加密后的字符串
 */
export function encryptBase64(str: string): string {
  return window.btoa(encodeURIComponent(str))
}

/**
 * Base64解密
 * @param str 需要解密的字符串
 * @returns 解密后的字符串
 */
export function decryptBase64(str: string): string {
  return decodeURIComponent(window.atob(str))
}

/**
 * 简单加密（仅用于演示，生产环境应使用更安全的加密方式）
 * @param str 需要加密的字符串
 * @returns 加密后的字符串
 */
export function encrypt(str: string): string {
  return encryptBase64(str)
}

/**
 * 简单解密（仅用于演示，生产环境应使用更安全的解密方式）
 * @param str 需要解密的字符串
 * @returns 解密后的字符串
 */
export function decrypt(str: string): string {
  return decryptBase64(str)
}