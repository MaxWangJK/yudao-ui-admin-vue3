import type { App } from 'vue'
import { Icon } from './Icon'
import Vue3Barcode from 'vue3-barcode'

export const setupGlobCom = (app: App<Element>): void => {
  app.component('Icon', Icon)
  app.component('Barcode', Vue3Barcode)
}
