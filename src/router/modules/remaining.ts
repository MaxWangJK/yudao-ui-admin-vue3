import { Layout } from '@/utils/routerHelper'

const { t } = useI18n()
/**
 * redirect: noredirect        当设置 noredirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'          设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * meta : {
 hidden: true              当设置 true 的时候该路由不会再侧边栏出现 如404，login等页面(默认 false)

 alwaysShow: true          当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式，
 只有一个时，会将那个子路由当做根路由显示在侧边栏，
 若你想不管路由下面的 children 声明的个数都显示你的根路由，
 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，
 一直显示根路由(默认 false)

 title: 'title'            设置该路由在侧边栏和面包屑中展示的名字

 icon: 'svg-name'          设置该路由的图标

 noCache: true             如果设置为true，则不会被 <keep-alive> 缓存(默认 false)

 breadcrumb: false         如果设置为false，则不会在breadcrumb面包屑中显示(默认 true)

 affix: true               如果设置为true，则会一直固定在tag项中(默认 false)

 noTagsView: true          如果设置为true，则不会出现在tag中(默认 false)

 activeMenu: '/dashboard'  显示高亮的路由路径

 followAuth: '/dashboard'  跟随哪个路由进行权限过滤

 canTo: true               设置为true即使hidden为true，也依然可以进行路由跳转(默认 false)
 }
 **/
const remainingRouter: AppRouteRecordRaw[] = [
  {
    path: '/redirect',
    component: Layout,
    name: 'Redirect',
    children: [
      {
        path: '/redirect/:path(.*)',
        name: 'Redirect',
        component: () => import('@/views/Redirect/Redirect.vue'),
        meta: {}
      }
    ],
    meta: {
      hidden: true,
      noTagsView: true
    }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    name: 'Home',
    meta: {},
    children: [
      {
        path: 'index',
        component: () => import('@/views/Home/Index.vue'),
        name: 'Index',
        meta: {
          title: t('router.home'),
          icon: 'ep:home-filled',
          noCache: false,
          affix: true
        }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    name: 'UserInfo',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'profile',
        component: () => import('@/views/Profile/Index.vue'),
        name: 'Profile',
        meta: {
          canTo: true,
          hidden: true,
          noTagsView: false,
          icon: 'ep:user',
          title: t('common.profile')
        }
      },
      {
        path: 'notify-message',
        component: () => import('@/views/system/notify/my/index.vue'),
        name: 'MyNotifyMessage',
        meta: {
          canTo: true,
          hidden: true,
          noTagsView: false,
          icon: 'ep:message',
          title: '我的站内信'
        }
      }
    ]
  },
  {
    path: '/dict',
    component: Layout,
    name: 'dict',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'type/data/:dictType',
        component: () => import('@/views/system/dict/data/index.vue'),
        name: 'SystemDictData',
        meta: {
          title: '字典数据',
          noCache: true,
          hidden: true,
          canTo: true,
          icon: '',
          activeMenu: '/system/dict'
        }
      }
    ]
  },

  {
    path: '/codegen',
    component: Layout,
    name: 'CodegenEdit',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'edit',
        component: () => import('@/views/infra/codegen/EditTable.vue'),
        name: 'InfraCodegenEditTable',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          icon: 'ep:edit',
          title: '修改生成配置',
          activeMenu: 'infra/codegen/index'
        }
      }
    ]
  },
  {
    path: '/job',
    component: Layout,
    name: 'JobL',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'job-log',
        component: () => import('@/views/infra/job/logger/index.vue'),
        name: 'InfraJobLog',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          icon: 'ep:edit',
          title: '调度日志',
          activeMenu: 'infra/job/index'
        }
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/Login/Login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/sso',
    component: () => import('@/views/Login/Login.vue'),
    name: 'SSOLogin',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/social-login',
    component: () => import('@/views/Login/SocialLogin.vue'),
    name: 'SocialLogin',
    meta: {
      hidden: true,
      title: t('router.socialLogin'),
      noTagsView: true
    }
  },
  {
    path: '/403',
    component: () => import('@/views/Error/403.vue'),
    name: 'NoAccess',
    meta: {
      hidden: true,
      title: '403',
      noTagsView: true
    }
  },
  {
    path: '/404',
    component: () => import('@/views/Error/404.vue'),
    name: 'NoFound',
    meta: {
      hidden: true,
      title: '404',
      noTagsView: true
    }
  },
  {
    path: '/500',
    component: () => import('@/views/Error/500.vue'),
    name: 'Error',
    meta: {
      hidden: true,
      title: '500',
      noTagsView: true
    }
  },
  {
    path: '/bpm',
    component: Layout,
    name: 'bpm',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'manager/form/edit',
        component: () => import('@/views/bpm/form/editor/index.vue'),
        name: 'BpmFormEditor',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '设计流程表单',
          activeMenu: '/bpm/manager/form'
        }
      },
      {
        path: 'manager/definition',
        component: () => import('@/views/bpm/model/definition/index.vue'),
        name: 'BpmProcessDefinition',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '流程定义',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'process-instance/detail',
        component: () => import('@/views/bpm/processInstance/detail/index.vue'),
        name: 'BpmProcessInstanceDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '流程详情',
          activeMenu: '/bpm/task/my'
        },
        props: (route) => ({
          id: route.query.id,
          taskId: route.query.taskId,
          activityId: route.query.activityId
        })
      },
      {
        path: 'process-instance/report',
        component: () => import('@/views/bpm/processInstance/report/index.vue'),
        name: 'BpmProcessInstanceReport',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '数据报表',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'oa/leave/create',
        component: () => import('@/views/bpm/oa/leave/create.vue'),
        name: 'OALeaveCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '发起 OA 请假',
          activeMenu: '/bpm/oa/leave'
        }
      },
      {
        path: 'oa/leave/detail',
        component: () => import('@/views/bpm/oa/leave/detail.vue'),
        name: 'OALeaveDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '查看 OA 请假',
          activeMenu: '/bpm/oa/leave'
        }
      },
      {
        path: 'manager/model/create',
        component: () => import('@/views/bpm/model/form/index.vue'),
        name: 'BpmModelCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '创建流程',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'manager/model/:type/:id',
        component: () => import('@/views/bpm/model/form/index.vue'),
        name: 'BpmModelUpdate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '修改流程',
          activeMenu: '/bpm/manager/model'
        }
      }
    ]
  },
  {
    path: '/mall/product', // 商品中心
    component: Layout,
    name: 'ProductCenter',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'spu/add',
        component: () => import('@/views/mall/product/spu/form/index.vue'),
        name: 'ProductSpuAdd',
        meta: {
          noCache: false, // 需要缓存
          hidden: true,
          canTo: true,
          icon: 'ep:edit',
          title: '商品添加',
          activeMenu: '/mall/product/spu'
        }
      },
      {
        path: 'spu/edit/:id(\\d+)',
        component: () => import('@/views/mall/product/spu/form/index.vue'),
        name: 'ProductSpuEdit',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          icon: 'ep:edit',
          title: '商品编辑',
          activeMenu: '/mall/product/spu'
        }
      },
      {
        path: 'spu/detail/:id(\\d+)',
        component: () => import('@/views/mall/product/spu/form/index.vue'),
        name: 'ProductSpuDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          icon: 'ep:view',
          title: '商品详情',
          activeMenu: '/mall/product/spu'
        }
      },
      {
        path: 'property/value/:propertyId(\\d+)',
        component: () => import('@/views/mall/product/property/value/index.vue'),
        name: 'ProductPropertyValue',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          icon: 'ep:view',
          title: '商品属性值',
          activeMenu: '/product/property'
        }
      }
    ]
  },
  {
    path: '/mall/trade', // 交易中心
    component: Layout,
    name: 'TradeCenter',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'order/detail/:id(\\d+)',
        component: () => import('@/views/mall/trade/order/detail/index.vue'),
        name: 'TradeOrderDetail',
        meta: { title: '订单详情', icon: 'ep:view', activeMenu: '/mall/trade/order' }
      },
      {
        path: 'after-sale/detail/:id(\\d+)',
        component: () => import('@/views/mall/trade/afterSale/detail/index.vue'),
        name: 'TradeAfterSaleDetail',
        meta: { title: '退款详情', icon: 'ep:view', activeMenu: '/mall/trade/after-sale' }
      }
    ]
  },
  {
    path: '/member',
    component: Layout,
    name: 'MemberCenter',
    meta: { hidden: true },
    children: [
      {
        path: 'user/detail/:id',
        name: 'MemberUserDetail',
        meta: {
          title: '会员详情',
          noCache: true,
          hidden: true
        },
        component: () => import('@/views/member/user/detail/index.vue')
      }
    ]
  },
  {
    path: '/pay',
    component: Layout,
    name: 'pay',
    meta: { hidden: true },
    children: [
      {
        path: 'cashier',
        name: 'PayCashier',
        meta: {
          title: '收银台',
          noCache: true,
          hidden: true
        },
        component: () => import('@/views/pay/cashier/index.vue')
      }
    ]
  },
  {
    path: '/diy',
    name: 'DiyCenter',
    meta: { hidden: true },
    component: Layout,
    children: [
      {
        path: 'template/decorate/:id',
        name: 'DiyTemplateDecorate',
        meta: {
          title: '模板装修',
          noCache: true,
          hidden: true,
          activeMenu: '/mall/promotion/diy/template'
        },
        component: () => import('@/views/mall/promotion/diy/template/decorate.vue')
      },
      {
        path: 'page/decorate/:id',
        name: 'DiyPageDecorate',
        meta: {
          title: '页面装修',
          noCache: true,
          hidden: true,
          activeMenu: '/mall/promotion/diy/page'
        },
        component: () => import('@/views/mall/promotion/diy/page/decorate.vue')
      }
    ]
  },
  {
    path: '/crm',
    component: Layout,
    name: 'CrmCenter',
    meta: { hidden: true },
    children: [
      {
        path: 'clue/detail/:id',
        name: 'CrmClueDetail',
        meta: {
          title: '线索详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/clue'
        },
        component: () => import('@/views/crm/clue/detail/index.vue')
      },
      {
        path: 'customer/HighSeasDetail/:id',
        name: 'CrmCustomerHighSeasDetail',
        meta: {
          title: '客户公海详情',
          noCache: false,
          hidden: true,
          activeMenu: '/crm/customer/pool'
        },
        component: () => import('@/views/crm/customer/detail/highSeasIndex.vue')
      },
      {
        path: 'customer/detail/:id',
        name: 'CrmCustomerDetail',
        meta: {
          title: '客户详情',
          noCache: false,
          hidden: true,
          activeMenu: '/crm/customer'
        },
        component: () => import('@/views/crm/customer/detail/index.vue')
      },
      {
        path: 'business/detail/:id',
        name: 'CrmBusinessDetail',
        meta: {
          title: '商机详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/business'
        },
        component: () => import('@/views/crm/business/detail/index.vue')
      },
      {
        path: 'business/bill-templete-add',
        name: 'BillTempleteAdd',
        meta: {
          title: '票据模版新增',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/bill-template'
        },
        component: () => import('@/views/crm/billtemplate/BillTemplateForm.vue')
      },
      {
        path: 'business/bill-templete-edit',
        name: 'BillTempleteEdit',
        meta: {
          title: '票据模版编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/bill-template'
        },
        component: () => import('@/views/crm/billtemplate/BillTemplateForm.vue')
      },
      {
        path: 'quotation/QuotationForm',
        name: 'QuotationAdd',
        meta: {
          title: '方案报价新增',
          noCache: true,
          canTo: true,
          hidden: true,
          activeMenu: '/crm/quotation'
        },
        component: () => import('@/views/crm/quotation/QuotationForm.vue')
      },
      {
        path: 'business/quotationEdit',
        name: 'QuotationEdit',
        meta: {
          title: '方案报价编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/quotation'
        },
        component: () => import('@/views/crm/quotation/QuotationForm.vue')
      },
      {
        path: 'quotation/QuotationDetail',
        name: 'QuotationDetail',
        meta: {
          title: '方案报价详情',
          noCache: true,
          canTo: true,
          hidden: true,
          activeMenu: '/crm/quotation'
        },
        component: () => import('@/views/crm/quotation/QuotationDetail.vue')
      },
      {
        path: 'business/add',
        name: 'CrmBusinessAdd',
        meta: {
          title: '商机新增',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/business'
        },
        component: () => import('@/views/crm/business/BusinessForm.vue')
      },
      {
        path: 'business/edit',
        name: 'CrmBusinesseEdit',
        meta: {
          title: '商机编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/business'
        },
        component: () => import('@/views/crm/business/BusinessForm.vue')
      },
      {
        path: 'contract/ContractForm',
        name: 'CrmContractAdd',
        meta: {
          title: '合同新增',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/contract'
        },
        component: () => import('@/views/crm/contract/ContractForm.vue')
      },
      {
        path: 'contract/edit',
        name: 'CrmContractEdit',
        meta: {
          title: '合同编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/contract'
        },
        component: () => import('@/views/crm/contract/ContractForm.vue')
      },
      {
        path: 'contract/ContractChange',
        name: 'CrmContractChange',
        meta: {
          title: '合同变更',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/contract'
        },
        component: () => import('@/views/crm/contract/ContractChange.vue')
      },
      {
        path: 'contract/detail/ContractChangeDetail',
        name: 'CrmContractChangeDetail',
        meta: {
          title: '合同变更详情',
          noCache: true,
          canTo: true,
          hidden: true,
          activeMenu: '/crm/contract'
        },
        component: () => import('@/views/crm/contract/detail/ContractChangeDetail.vue')
      },
      {
        path: 'contract/detail/index',
        name: 'CrmContractDetail',
        meta: {
          title: '合同详情',
          noCache: true,
          canTo: true,
          hidden: true,
          activeMenu: '/crm/contract'
        },
        component: () => import('@/views/crm/contract/detail/index.vue')
      },
      {
        path: 'receivable-plan/detail/:id',
        name: 'CrmReceivablePlanDetail',
        meta: {
          title: '回款计划详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/receivable-plan'
        },
        component: () => import('@/views/crm/receivable/plan/detail/index.vue')
      },
      {
        path: 'receivable/detail/:id',
        name: 'CrmReceivableDetail',
        meta: {
          title: '回款详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/receivable'
        },
        component: () => import('@/views/crm/receivable/detail/index.vue')
      },
      {
        path: 'contact/detail/:id',
        name: 'CrmContactDetail',
        meta: {
          title: '联系人详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/contact'
        },
        component: () => import('@/views/crm/contact/detail/index.vue')
      },
      {
        path: 'product/detail/:id',
        name: 'CrmProductDetail',
        meta: {
          title: '产品详情',
          noCache: true,
          hidden: true,
          activeMenu: '/crm/product'
        },
        component: () => import('@/views/crm/product/detail/index.vue')
      },
      {
        path: 'customer-suggestion/detail',
        component: () => import('@/views/crm/customer-suggestion/detail.vue'),
        name: 'CustomerSuggestionDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '客户建议详情',
          activeMenu: '/crm/customer-suggestion'
        }
      },
      {
        path: 'customer-suggestion/create',
        component: () => import('@/views/crm/customer-suggestion/create.vue'),
        name: 'CustomerSuggestionCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '新增客户建议',
          activeMenu: '/crm/customer-suggestion'
        }
      },
      {
        path: 'customer-complaints/detail',
        component: () => import('@/views/crm/customer-complaints/detail.vue'),
        name: 'CustomerComplaintsDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '客户投诉详情',
          activeMenu: '/crm/customer-complaints'
        }
      },
      {
        path: 'customer-complaints/create',
        component: () => import('@/views/crm/customer-complaints/create.vue'),
        name: 'CustomerComplaintsCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '新增客户投诉',
          activeMenu: '/crm/customer-complaints'
        }
      },
      {
        path: 'feedback/CustomerFeedbackForm',
        component: () => import('@/views/crm/feedback/CustomerFeedbackForm.vue'),
        name: 'CustomerFeedbackCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '客户反馈新增',
          activeMenu: '/crm/feed-back'
        }
      },
      {
        path: 'feedback/CustomerFeedbackFormEdit',
        component: () => import('@/views/crm/feedback/CustomerFeedbackForm.vue'),
        name: 'CustomerFeedbackEdit',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '客户反馈编辑',
          activeMenu: '/crm/feed-back'
        }
      },
      {
        path: 'feedback/CustomerFeedbackDetail',
        component: () => import('@/views/crm/feedback/CustomerFeedbackDetail.vue'),
        name: 'CustomerFeedbackDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '客户反馈详情',
          activeMenu: '/crm/feed-back'
        }
      },
      {
        path: 'filetemplate/previewDoc',
        component: () => import('@/views/crm/filetemplate/previewDoc.vue'),
        name: 'FileTemplatePreviewDoc',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '合同预览',
          activeMenu: '/crm/filetemplate'
        }
      },
      {
        path: 'filetemplate/preview',
        component: () => import('@/components/IFrame/src/preview.vue'),
        name: 'FileTemplatePreview',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '文件预览',
          activeMenu: '/filetemplate/preview'
        }
      }
    ]
  },
  {
    path: '/project',
    component: Layout,
    name: 'ProCenter',
    meta: { hidden: true },
    children: [
      {
        path: 'project/ProjectForm',
        name: 'ProProAdd',
        meta: {
          title: '项目管理新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/project'
        },
        component: () => import('@/views/project/project/ProjectForm.vue')
      },
      {
        path: 'project/ProjectFormEdit',
        name: 'ProProEdit',
        meta: {
          title: '项目管理编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/project/project'
        },
        component: () => import('@/views/project/project/ProjectForm.vue')
      },
      {
        path: 'project/ProjectDetail',
        name: 'ProProDetail',
        meta: {
          title: '项目管理详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/project'
        },
        component: () => import('@/views/project/project/ProjectDetail.vue')
      },
      {
        path: 'components/TaskDetail',
        name: 'ProComDetail',
        meta: {
          title: '任务详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/project'
        },
        component: () => import('@/views/project/project/components/TaskDetail.vue')
      },
      {
        path: 'components/TaskAdd',
        name: 'ProComAdd',
        meta: {
          title: '任务新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/project'
        },
        component: () => import('@/views/project/project/components/TaskAdd.vue')
      },
      {
        path: 'online/OnlineApplicationForm',
        name: 'OnlineAppAdd',
        meta: {
          title: '上线申请新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/online'
        },
        component: () => import('@/views/project/online/OnlineApplicationForm.vue')
      },
      {
        path: 'online/OnlineApplicationEdit',
        name: 'OnlineAppEdit',
        meta: {
          title: '上线申请编辑',
          noCache: true,
          hidden: true,
          activeMenu: '/project/online'
        },
        component: () => import('@/views/project/online/OnlineApplicationForm.vue')
      },
      {
        path: 'online/OnlineApplicationDetail',
        name: 'OnlineAppDetail',
        meta: {
          title: '上线申请详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/online'
        },
        component: () => import('@/views/project/online/OnlineApplicationDetail.vue')
      },
      {
        path: 'briefWork/BriefWorkProcess',
        name: 'DayReportDetail',
        meta: {
          title: '日报详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/briefWork'
        },
        component: () => import('@/views/project/briefWork/BriefWorkDetail.vue')
      },
      {
        path: 'briefWork/BriefWorkForm',
        name: 'DayReportAdd',
        meta: {
          title: '日报新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/briefWork'
        },
        component: () => import('@/views/project/briefWork/BriefWorkForm.vue')
      },
      {
        path: 'briefWeekWork/BriefworkWeekDetail',
        name: 'WeekReportDetail',
        meta: {
          title: '周报详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/bridfWeekWork'
        },
        component: () => import('@/views/project/briefWeekWork/BriefWorkWeekDetail.vue')
      },
      {
        path: 'briefWeekWork/BriefWorkWeekForm',
        name: 'WeekReportAdd',
        meta: {
          title: '周报新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/bridfWeekWork'
        },
        component: () => import('@/views/project/briefWeekWork/BriefWorkWeekForm.vue')
      },
      {
        path: 'briefMonthWork/BriefWorkMonthDetail',
        name: 'MonthReportDetail',
        meta: {
          title: '月报详情',
          noCache: true,
          hidden: true,
          activeMenu: '/project/bridfWeekWork'
        },
        component: () => import('@/views/project/briefMonthWork/BriefMonthWorkDetail.vue')
      },
      {
        path: 'briefMonthWork/BriefWorkMonthForm',
        name: 'MonthReportAdd',
        meta: {
          title: '月报新增',
          noCache: true,
          hidden: true,
          activeMenu: '/project/bridfWeekWork'
        },
        component: () => import('@/views/project/briefMonthWork/BriefWorkMonthForm.vue')
      },
    ]
  },
  {
    path: '/hrm',
    component: Layout,
    name: 'HrmCenter',
    meta: { hidden: true },
    children: [
      {
        path: 'mentorsapply/MentorsApplyForm',
        name: 'MentorsApplyAdd',
        meta: {
          title: '师徒新增',
          noCache: true,
          hidden: true,
          activeMenu: '/hrm/mentorsapply'
        },
        component: () => import('@/views/hrm/mentorsapply/MentorsApplyForm.vue')
      },
      {
        path: 'certificaterequest/CertificateRequestForm',
        name: 'CertificateRequestAdd',
        meta: {
          title: '人事证明新增',
          noCache: true,
          hidden: true,
          activeMenu: '/hrm/certificaterequest'
        },
        component: () => import('@/views/hrm/certificaterequest/CertificateRequestForm.vue')
      },
      {
        path: 'talentpool/TalentPoolForm',
        name: 'TalentPoolAdd',
        meta: {
          title: '人才库管理新增',
          noCache: true,
          hidden: true,
          activeMenu: '/hrm/talentpool'
        },
        component: () => import('@/views/hrm/talentpool/TalentPoolForm.vue')
      },
      {
        path: 'recruitmentrequest/RecruitmentRequestForm',
        name: 'RecruitmentRequestAdd',
        meta: {
          title: '招聘新增',
          noCache: true,
          hidden: true,
          activeMenu: '/hrm/recruitmentrequest'
        },
        component: () => import('@/views/hrm/recruitmentrequest/RecruitmentRequestForm.vue')
      },
    ]
  },
  {
    path: '/ai',
    component: Layout,
    name: 'Ai',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'image/square',
        component: () => import('@/views/ai/image/square/index.vue'),
        name: 'AiImageSquare',
        meta: {
          title: '绘图作品',
          icon: 'ep:home-filled',
          noCache: false
        }
      },
      {
        path: 'knowledge/document',
        component: () => import('@/views/ai/knowledge/document/index.vue'),
        name: 'AiKnowledgeDocument',
        meta: {
          title: '知识库文档',
          icon: 'ep:document',
          noCache: false,
          activeMenu: '/ai/knowledge'
        }
      },
      {
        path: 'knowledge/document/create',
        component: () => import('@/views/ai/knowledge/document/form/index.vue'),
        name: 'AiKnowledgeDocumentCreate',
        meta: {
          title: '创建文档',
          icon: 'ep:plus',
          noCache: true,
          hidden: true,
          activeMenu: '/ai/knowledge'
        }
      },
      {
        path: 'knowledge/document/update',
        component: () => import('@/views/ai/knowledge/document/form/index.vue'),
        name: 'AiKnowledgeDocumentUpdate',
        meta: {
          title: '修改文档',
          icon: 'ep:edit',
          noCache: true,
          hidden: true,
          activeMenu: '/ai/knowledge'
        }
      },
      {
        path: 'knowledge/retrieval',
        component: () => import('@/views/ai/knowledge/knowledge/retrieval/index.vue'),
        name: 'AiKnowledgeRetrieval',
        meta: {
          title: '文档召回测试',
          icon: 'ep:search',
          noCache: true,
          hidden: true,
          activeMenu: '/ai/knowledge'
        }
      },
      {
        path: 'knowledge/segment',
        component: () => import('@/views/ai/knowledge/segment/index.vue'),
        name: 'AiKnowledgeSegment',
        meta: {
          title: '知识库分段',
          icon: 'ep:tickets',
          noCache: true,
          hidden: true,
          activeMenu: '/ai/knowledge'
        }
      },
      {
        path: 'console/workflow/create',
        component: () => import('@/views/ai/workflow/form/index.vue'),
        name: 'AiWorkflowCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '设计 AI 工作流',
          activeMenu: '/ai/console/workflow'
        }
      },
      {
        path: 'console/workflow/:type/:id',
        component: () => import('@/views/ai/workflow/form/index.vue'),
        name: 'AiWorkflowUpdate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '设计 AI 工作流',
          activeMenu: '/ai/console/workflow'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/Error/404.vue'),
    name: '',
    meta: {
      title: '404',
      hidden: true,
      breadcrumb: false
    }
  },
  {
    path: '/iot',
    component: Layout,
    name: 'IOT',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'product/product/detail/:id',
        name: 'IoTProductDetail',
        meta: {
          title: '产品详情',
          noCache: true,
          hidden: true,
          activeMenu: '/iot/device/product'
        },
        component: () => import('@/views/iot/product/product/detail/index.vue')
      },
      {
        path: 'device/detail/:id',
        name: 'IoTDeviceDetail',
        meta: {
          title: '设备详情',
          noCache: true,
          hidden: true,
          activeMenu: '/iot/device/device'
        },
        component: () => import('@/views/iot/device/device/detail/index.vue')
      },
      {
        path: 'plugin/detail/:id',
        name: 'IoTPluginDetail',
        meta: {
          title: '插件详情',
          noCache: true,
          hidden: true,
          activeMenu: '/iot/plugin'
        },
        component: () => import('@/views/iot/plugin/detail/index.vue')
      }
    ]
  }
]

export default remainingRouter
