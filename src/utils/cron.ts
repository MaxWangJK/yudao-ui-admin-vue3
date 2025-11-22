/**
 * Cron 表达式翻译成中文描述
 * 使用 cronstrue 库进行转换
 */
import cronstrue from 'cronstrue/i18n'

export function cronToChinese(cron: string): string {
  if (!cron || typeof cron !== "string") {
    return "无效的 Cron 表达式";
  }

  try {
    // 使用 cronstrue 库转换为中文
    return cronstrue.toString(cron.trim(), {
      locale: 'zh_CN', // 设置语言为简体中文
      use24HourTimeFormat: true // 使用24小时制
    });
  } catch (error) {
    return "Cron 表达式格式错误";
  }
}
