export const routerlist = [
  {
    hidden: false,
    name: 'System',
    path: '/system',
    component: 'Layout',
    query: '',
    meta: {
      title: '系统管理',
      icon: 'system',
      noCache: false
    },
    alwaysShow: true,
    redirect: 'noRedirect',
    children: [
      {
        hidden: false,
        name: 'User',
        path: 'user',
        component: 'system/user/index',
        query: '',
        meta: {
          title: '用户管理',
          icon: 'user',
          noCache: false
        }
      }
    ]
  },
  {
    hidden: false,
    name: 'Data',
    path: '/data',
    component: 'Layout',
    query: '',
    meta: {
      title: '数据管理',
      icon: 'system',
      noCache: false
    },
    alwaysShow: true,
    redirect: 'noRedirect',
    children: [
      {
        hidden: false,
        name: 'Personnel',
        path: 'personnel',
        component: 'data/personnel/index',
        query: '',
        meta: {
          title: '企业人员数据',
          icon: 'user',
          noCache: false
        }
      }
    ]
  },
  {
    hidden: false,
    name: 'Mobile',
    path: '/mobile',
    component: 'Layout',
    query: '',
    meta: {
      title: '移动端管理',
      icon: 'system',
      noCache: false
    },
    alwaysShow: true,
    redirect: 'noRedirect',
    children: [
      {
        hidden: false,
        name: 'Banner',
        path: 'banner',
        component: 'mobile/banner/index',
        query: '',
        meta: {
          title: 'Banner管理',
          icon: 'user',
          noCache: false
        }
      },
      {
        hidden: false,
        name: 'Application',
        path: 'application',
        component: 'mobile/application/index',
        query: '',
        meta: {
          title: '应用管理',
          icon: 'user',
          noCache: false
        }
      },
      {
        hidden: false,
        name: 'Category',
        path: 'category',
        component: 'mobile/category/index',
        query: '',
        meta: {
          title: '应用分类',
          icon: 'user',
          noCache: false
        }
      },
      {
        hidden: false,
        name: 'Version',
        path: 'version',
        component: 'mobile/version/index',
        query: '',
        meta: {
          title: '版本管理',
          icon: 'user',
          noCache: false
        }
      },
      {
        hidden: false,
        name: 'Demo',
        path: 'Demo',
        component: 'mobile/Demo/index',
        query: '',
        meta: {
          title: 'Demo',
          icon: 'user',
          noCache: false
        }
      },
      {
        hidden: false,
        name: 'aieditor',
        path: 'aieditor',
        component: 'mobile/aieditor/index',
        query: '',
        meta: {
          title: 'aieditor',
          icon: 'user',
          noCache: false
        }
      }
    ]
  },

  {
    hidden: false,
    name: 'GoodsMange',
    path: '/goodsMange',
    component: 'Layout',
    query: '',
    meta: {
      title: '商品管理',
      icon: 'system',
      noCache: false
    },
    alwaysShow: true,
    redirect: 'noRedirect',
    children: [
      {
        hidden: false,
        name: 'Goods',
        path: 'goods',
        component: 'goods-mange/goods/index',
        query: '',
        meta: {
          title: '商品列表',
          icon: 'user',
          noCache: false
        }
      }
    ]
  }
]
