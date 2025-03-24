import type { App } from 'vue'
import type { Router } from 'vue-router'
import {
  createProvider,
  LocalService,
  createModules,
  NodeEnv,
  autoUpdate,
  ContextMode,
  notify,
  loading,
  createAdapter,
  createServiceRequest,
  kebabCase
} from '@vtj/web'
import type { ProjectSchema, PageFile } from '@vtj/core'
import '@vtj/web/src/index.scss'

export interface SetupVtjOptions {
  id: string
  app: App
  ready?: () => void
}

export interface setupVtjRoutesOptions {
  id: string
  router: Router
  routes: any[]
  layout: any
}

export function setupVtj(options: SetupVtjOptions) {
  const { id, app, ready } = options
  const adapter = createAdapter({ loading, notify })
  const service = new LocalService(createServiceRequest(notify))
  const modules = createModules()
  const { provider, onReady } = createProvider({
    nodeEnv: process.env.NODE_ENV as NodeEnv,
    mode: ContextMode.Raw,
    modules,
    adapter,
    service,
    dependencies: {
      Vue: () => import('vue'),
      VueRouter: () => import('vue-router')
    },
    project: {
      id
    }
  })

  onReady(async () => {
    app.use(provider)
    ready && ready()
  })

  if (process.env.NODE_ENV === 'production') {
    autoUpdate()
  }
}

function toElIcon(icon?: string) {
  return icon ? `vi-ep:${kebabCase(icon)}` : undefined
}

function createPageRoute(page: PageFile) {
  const { id, title, icon, hidden, cache = false, meta = {} } = page
  return {
    path: `page/${id}`,
    name: `Page_${id}`,
    component: () => import(`$vtj/vue/${id}.vue`),
    meta: {
      title,
      hidden,
      icon: toElIcon(icon),
      noCache: !cache,
      ...meta
    }
  }
}

function createNoMaskRoute(page: PageFile) {
  const { id, title, icon, cache = false, meta = {} } = page
  return {
    path: `/page/${id}`,
    component: () => import(`$vtj/vue/${id}.vue`),
    meta: {
      title,
      icon: toElIcon(icon),
      hidden: true,
      noCache: !cache,
      ...meta
    }
  }
}

function childrenToRoutes(children: PageFile[] = [], noMask: any[]) {
  return children.map((child) => {
    const { id, dir, mask = true, title, icon, hidden } = child
    if (dir) {
      return {
        path: '',
        name: `Dir_${id}`,
        redirect: `/page/${id}`,
        meta: {
          hidden,
          title,
          alwaysShow: true,
          icon: toElIcon(icon)
        },
        children: childrenToRoutes(child.children, noMask)
      }
    }
    if (!mask) {
      noMask.push(createNoMaskRoute(child))
    }
    return createPageRoute(child)
  })
}

function pagesToRoutes(pages: PageFile[], layout: any) {
  const noMask: any[] = []
  const items: any[] = []
  for (const page of pages) {
    const { id, dir, mask = true, title, icon, hidden, children = [] } = page
    if (!dir && !mask) {
      noMask.push(createNoMaskRoute(page))
    }

    if (children.length) {
      items.push({
        path: '/',
        name: `Root_${id}`,
        component: layout,
        meta: {
          hidden,
          title,
          alwaysShow: true,
          icon: toElIcon(icon)
        },
        children: childrenToRoutes(children, noMask)
      })
    } else {
      items.push({
        path: '/',
        name: `Root_${id}`,
        component: layout,
        meta: {
          hidden,
          title,
          alwaysShow: !!dir,
          icon: toElIcon(icon)
        },
        children: dir ? [] : [createPageRoute(page)]
      })
    }
  }
  return [...noMask, ...items]
}

export async function setupVtjRoutes(options: setupVtjRoutesOptions) {
  const modules = createModules()
  const { id, layout, routes, router } = options
  const loader = modules[`.vtj/projects/${id}.json`]
  if (loader) {
    const project = ((await loader()) as any).default as ProjectSchema
    const pages = project.pages || []
    const pageRoutes = pagesToRoutes(pages, layout)
    console.log(pageRoutes)
    routes.unshift(...pageRoutes)
    routes.forEach((item) => {
      router.addRoute(item)
    })
  }
}
