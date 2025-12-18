import auth from '@/plugins/auth'
import { cloneDeep } from 'lodash-es'
import IconSvg from '@/components/IconSvg/index.vue'
import { h, ref } from 'vue'
import router, { constantRoutes, dynamicRoutes } from '@/routers'

import { routerlist } from '@/routers/data'
const Layout = () => import('@/layout/index.vue')
import ParentView from '@/components/ParentView/index.vue'
import InnerLink from '@/components/InnerLink/index.vue'
import { defineStore } from 'pinia'

// 匹配views里面所有的.vue文件
const modules = import.meta.glob('@/views/**/*.vue')
interface Route {
  [key: string]: any
}
const usePermissionStore = defineStore('permission', {
  state: (): {
    routes: Route[]
    addRoutes: Route[]
    defaultRoutes: Route[]
    topbarRouters: Route[]
    sidebarRouters: Route[]
    menuList: any[]
  } => ({
    routes: [],
    addRoutes: [],
    defaultRoutes: [],
    topbarRouters: [],
    sidebarRouters: [],
    menuList: []
  }),
  actions: {
    setRoutes(routes: any) {
      this.addRoutes = routes
      this.routes = constantRoutes.concat(routes)
    },
    setDefaultRoutes(routes: any) {
      this.defaultRoutes = constantRoutes.concat(routes)
    },
    setTopbarRoutes(routes: any) {
      this.topbarRouters = routes
    },
    setSidebarRouters(routes: any) {
      console.log(routes, 'routers222222')
      this.sidebarRouters = routes
      this.menuList = handelRouteToMenu(routes)
    },
    generateRoutes() {
      return new Promise((resolve) => {
        const sdata = JSON.parse(JSON.stringify(routerlist))
        const rdata = JSON.parse(JSON.stringify(routerlist))
        const defaultData = JSON.parse(JSON.stringify(routerlist))
        const sidebarRoutes = filterAsyncRouter(sdata)
        const rewriteRoutes = filterAsyncRouter(rdata, false, true)
        const defaultRoutes = filterAsyncRouter(defaultData)
        const asyncRoutes: any[] = filterDynamicRoutes(dynamicRoutes)
        asyncRoutes.forEach((route) => {
          router.addRoute(route)
        })
        this.setRoutes(rewriteRoutes)
        this.setSidebarRouters(constantRoutes.concat(sidebarRoutes))
        this.setDefaultRoutes(sidebarRoutes)
        this.setTopbarRoutes(defaultRoutes)
        resolve(rewriteRoutes)
      })
    }
  }
})

// 遍历后台传来的路由字符串，转换为组件对象
function filterAsyncRouter(asyncRouterMap, lastRouter = false, type = false) {
  return asyncRouterMap.filter((route) => {
    if (type && route.children) {
      route.children = filterChildren(route.children)
    }
    if (route.component) {
      // Layout ParentView 组件特殊处理
      if (route.component === 'Layout') {
        route.component = Layout
      } else if (route.component === 'ParentView') {
        route.component = ParentView
      } else if (route.component === 'InnerLink') {
        route.component = InnerLink
      } else {
        route.component = loadView(route.component)
      }
    }
    if (route.children != null && route.children && route.children.length) {
      route.children = filterAsyncRouter(route.children, route, type)
    } else {
      delete route['children']
      delete route['redirect']
    }
    return true
  })
}

function filterChildren(childrenMap, lastRouter = false) {
  let children: any = []
  childrenMap.forEach((el, index) => {
    if (el.children && el.children.length) {
      if (el.component === 'ParentView' && !lastRouter) {
        el.children.forEach((c) => {
          c.path = el.path + '/' + c.path
          if (c.children && c.children.length) {
            children = children.concat(filterChildren(c.children, c))
            return
          }
          children.push(c)
        })
        return
      }
    }
    if (lastRouter) {
      el.path = lastRouter.path + '/' + el.path
    }
    children = children.concat(el)
  })
  return children
}

// 动态路由遍历，验证是否具备权限
export function filterDynamicRoutes(routes) {
  const res = []
  routes.forEach((route) => {
    if (route.permissions) {
      if (auth.hasPermiOr(route.permissions)) {
        res.push(route)
      }
    } else if (route.roles) {
      if (auth.hasRoleOr(route.roles)) {
        res.push(route)
      }
    }
  })
  return res
}

export const loadView = (view) => {
  let res
  for (const path in modules) {
    const dir = path.split('views/')[1].split('.vue')[0]
    if (dir === view) {
      res = () => modules[path]()
    }
  }
  return res
}
const onlyOneChild: any = ref({})
function hasOneShowingChild(children = [], parent: any) {
  if (!children) {
    children = []
  }
  const showingChildren = children.filter((item: any) => {
    if (item.hidden) {
      return false
    } else {
      // Temp set(will be used if only has one showing child)
      onlyOneChild.value = item
      return true
    }
  })

  // When there is only one child router, the child router is displayed by default
  if (showingChildren.length === 1) {
    return true
  }

  // Show parent if there are no child router to display
  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: '', noShowingChildren: true }
    return true
  }

  return false
}
interface ObjItem {
  key?: any
  icon?: any
  iconName?: string
  redirect?: string
  label?: string
  title?: string
  children?: ObjItem[]
}
// 将路由信息转化成左侧菜单数据
const handelRouteToMenu = (menu: any, basePath: string = '') => {
  if (menu.length === 0) return []
  const arr = []
  const list = cloneDeep(menu)
  for (let i = 0; i < list.length; i++) {
    if (!list[i].hidden) {
      const _hasOneShowingChild = hasOneShowingChild(list[i].children, list[i])
      if (
        _hasOneShowingChild &&
        (!onlyOneChild.value?.children || onlyOneChild.value?.noShowingChildren) &&
        !list[i].alwaysShow
      ) {
        const obj = <ObjItem>{}
        if (list[i].path === '' && list[i].redirect === '/index') {
          obj.iconName = list[i].children[0]?.meta?.icon
          obj.icon = () => h(IconSvg, { name: obj.iconName, width: '12px', height: '12px' })
          if (basePath) {
            obj.key = basePath + '/' + list[i].children[0].path
          } else {
            obj.key = list[i].children[0].path
          }
          obj.label = list[i].children[0]?.meta?.title ? list[i].children[0]?.meta?.title : ''
        } else {
          obj.iconName = list[i]?.meta?.icon
          obj.icon = () => h(IconSvg, { name: obj.iconName, width: '12px', height: '12px' })
          if (basePath) {
            obj.key = basePath + '/' + list[i].path
          } else {
            obj.key = list[i].path
          }
          obj.label = list[i]?.meta?.title
        }
        arr.push(obj)
      } else {
        const obj = <ObjItem>{}
        obj.iconName = list[i]?.meta?.icon
        obj.icon = () => h(IconSvg, { name: obj.iconName, width: '12px', height: '12px' })
        if (basePath) {
          obj.key = basePath + '/' + list[i].path
        } else {
          obj.key = list[i].path
        }
        obj.label = list[i]?.meta?.title ? list[i]?.meta?.title : ''
        if (list[i]?.children?.length > 0) {
          obj.children = handelRouteToMenu(list[i]?.children, obj.key)
        }
        arr.push(obj)
      }
    }
  }
  console.log(arr, 'arr')
  return arr
}
export default usePermissionStore
