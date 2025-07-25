import type { App } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'

// 自动导入modules目录下的所有静态路由，项目可以按模块分类增加路由文件
// by panda & inori_lover  25.03.21
const allRouters: RouteRecordRaw[] = Object.values<{ default: RouteRecordRaw[] }>(
  import.meta.glob('./modules/*.ts', { eager: true })
).reduce<RouteRecordRaw[]>((acc, module) => {
  // just ensure module.default is valid route define
  if (Array.isArray(module?.default)) {
    acc.push(...module.default)
  }

  return acc
}, [])

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_PATH), // createWebHashHistory URL带#，createWebHistory URL不带#
  strict: true,
  routes: allRouters, //自动导入的所有静态路由 by panda & inori_lover  25.03.21
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export const resetRouter = (): void => {
  const resetWhiteNameList = ['Redirect', 'Login', 'NoFound', 'Home']
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name && !resetWhiteNameList.includes(name as string)) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

export const setupRouter = (app: App<Element>) => {
  app.use(router)
}

export default router
