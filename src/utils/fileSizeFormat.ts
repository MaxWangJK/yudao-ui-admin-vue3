// fileSizeFormat.ts
export default function fileSizeFormat(value: number): string {
  const s = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB']
  const e = Math.floor(Math.log(value) / Math.log(1024))
  return (value / Math.pow(1024, Math.floor(e))).toFixed(2) + ' ' + s[e]
}
