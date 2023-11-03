import { ElSubMenu, ElMenuItem } from 'element-plus'
import type { RouteMeta } from 'vue-router'
import { isUrl } from '@/utils/is'
import { useRenderMenuTitle } from './useRenderMenuTitle'
import { useDesign } from '@/hooks/web/useDesign'
import { pathResolve } from '@/utils/routerHelper'

export const useRenderMenuItem = (menuMode: 'vertical' | 'horizontal') => {
  const { renderMenuTitle } = useRenderMenuTitle()
  const { getPrefixCls } = useDesign()
  const preFixCls = getPrefixCls('menu-popper')

  const renderMenuItemTitle = (router: AppRouteRecordRaw, fullPath: string) => {
    return (
      <ElMenuItem index={fullPath}>
        {{
          default: () => renderMenuTitle(router?.meta)
        }}
      </ElMenuItem>
    )
  }

  const renderMenuItemWithChildren = (router: AppRouteRecordRaw, fullPath: string) => {
    return (
      <ElSubMenu
        index={fullPath}
        popperClass={
          menuMode === 'vertical' ? `${preFixCls}--vertical` : `${preFixCls}--horizontal`
        }
      >
        {{
          title: () => renderMenuTitle(router.meta),
          default: () => renderMenuItem(router.children!, fullPath)
        }}
      </ElSubMenu>
    )
  }

  const renderMenuItem = (routers: AppRouteRecordRaw[], parentPath = '/') => {
    return routers.map((v) => {
      const meta = (v.meta ?? {}) as RouteMeta
      if (!meta.hidden) {
        const { children = [] } = v

        const showingChildren = children.filter((v) => !v.meta.hidden)

        const fullPath = isUrl(v.path) ? v.path : pathResolve(parentPath, v.path)

        if (!showingChildren.length) {
          return renderMenuItemTitle(v, fullPath)
        }
        if (showingChildren.length === 1 && !meta?.alwaysShow) {
          const child = showingChildren[0]
          const childFullPath = isUrl(child.path) ? child.path : pathResolve(fullPath, child.path)
          if (!child.children) {
            return renderMenuItemTitle(child, childFullPath)
          } else {
            return renderMenuItemWithChildren(child, childFullPath)
          }
        }
        return renderMenuItemWithChildren(v, fullPath)
      }
    })
  }

  return {
    renderMenuItem
  }
}
