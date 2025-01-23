import mitt from 'mitt'

type Events = {
  [K in string]: unknown
} & {
  zoom: number
  fit: void
  delete: void
  export: void
  undo: void
  reDo: void
  'edge-style': string
  'auto-layout': void
  'change-background': string
  'toggle-grid': boolean
  'change-layout': string
  'change-font': string
  'update-text-style': any
}

export const flowEventBus = mitt<Events>() 