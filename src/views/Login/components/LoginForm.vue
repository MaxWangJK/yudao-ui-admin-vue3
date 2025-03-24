<template>
  <Form
    v-show="getShow"
    :schema="schema"
    :rules="rules"
    label-position="top"
    hide-required-asterisk
    size="large"
    class="dark:(border-1 border-[var(--el-border-color)] border-solid)"
    @register="formRegister"
  />
  <Verify
    v-show="captchaEnable"
    ref="verifyRef"
    :captchaType="captchaType"
    :imgSize="{ width: '400px', height: '200px' }"
    mode="pop"
    @success="handleLogin"
    @ready="onVerifyReady"
  />
</template>

<script setup lang="tsx">
import { reactive, ref, watch, onMounted, unref, computed, onBeforeMount } from 'vue'
import { Form, FormSchema } from '@/components/Form'
import { useI18n } from '@/hooks/web/useI18n'
import { ElCheckbox, ElLink, ElLoading } from 'element-plus'
import { useForm } from '@/hooks/web/useForm'
import * as LoginApi from '@/api/login'
import Verify from '@/components/Verify/index.vue'
import { useAppStore } from '@/store/modules/app'
import { usePermissionStore } from '@/store/modules/permission'
import { useRouter } from 'vue-router'
import type { RouteLocationNormalizedLoaded, RouteRecordRaw } from 'vue-router'
import { Icon } from '@/components/Icon'
import { useUserStore } from '@/store/modules/user'
import { BaseButton } from '@/components/Button'
import type { UserLoginVO } from '@/api/login/types'
import { useMessage } from '@/hooks/web/useMessage'
import { setTenantId } from '@/utils/auth'

// 扩展登录表单类型，添加租户相关字段
type ExtendedLoginForm = UserLoginVO & {
  tenantName?: string
  tenantId?: string | number
  rememberMe?: boolean
}

// 登录状态枚举
enum LoginStateEnum {
  LOGIN,
  REGISTER,
  RESET_PASSWORD,
  MOBILE,
  QR_CODE
}

// 已经在表单验证规则中直接使用了对象字面量，不需要 useValidator

const emit = defineEmits(['to-register'])

const appStore = useAppStore()
const userStore = useUserStore()
const permissionStore = usePermissionStore()
const { currentRoute, addRoute, push } = useRouter()
const { t } = useI18n()
const message = useMessage()

// 登录状态
const loginState = ref(LoginStateEnum.LOGIN)
const getShow = computed(() => unref(loginState) === LoginStateEnum.LOGIN)

// 设置登录状态
const setLoginState = (state: LoginStateEnum) => {
  loginState.value = state
  if (state === LoginStateEnum.REGISTER) {
    toRegister()
  }
}

// 验证码相关
const verifyRef = ref()
const captchaType = ref('blockPuzzle') // blockPuzzle 滑块 clickWord 点击文字
const captchaEnable = ref(false)
const tenantEnable = ref(import.meta.env.VITE_APP_TENANT_ENABLE === 'true')

// 表单验证规则
const rules = reactive({
  username: [{ required: true, message: t('login.usernamePlaceholder'), trigger: 'blur' }],
  password: [{ required: true, message: t('login.passwordPlaceholder'), trigger: 'blur' }],
  tenantName: tenantEnable.value
    ? [{ required: true, message: t('login.tenantNamePlaceholder'), trigger: 'blur' }]
    : []
})

// 社交登录配置
const socialList = [
  { icon: 'vi-ant-design:github-filled', type: 0 },
  { icon: 'vi-ant-design:wechat-filled', type: 30 },
  { icon: 'vi-ant-design:alipay-circle-filled', type: 0 },
  { icon: 'vi-ant-design:dingtalk-circle-filled', type: 20 }
]

const schema = reactive<FormSchema[]>([
  {
    field: 'title',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return <h2 class="text-2xl font-bold text-center w-[100%]">{t('login.login')}</h2>
        }
      }
    }
  },
  {
    field: 'tenantName',
    label: t('login.tenantName'),
    value: import.meta.env.VITE_APP_DEFAULT_LOGIN_TENANT || '芋道源码',
    component: 'Input',
    colProps: {
      span: 24
    },
    componentProps: {
      placeholder: t('login.tenantNamePlaceholder') || '请输入租户名称',
      prefixIcon: 'ep:house'
    },
    ifShow: tenantEnable.value
  },
  {
    field: 'username',
    label: t('login.username'),
    value: import.meta.env.VITE_APP_DEFAULT_LOGIN_USERNAME || 'admin',
    component: 'Input',
    colProps: {
      span: 24
    },
    componentProps: {
      placeholder: t('login.usernamePlaceholder') || '请输入用户名',
      prefixIcon: 'ep:avatar'
    }
  },
  {
    field: 'password',
    label: t('login.password'),
    value: import.meta.env.VITE_APP_DEFAULT_LOGIN_PASSWORD || 'admin123',
    component: 'InputPassword',
    colProps: {
      span: 24
    },
    componentProps: {
      style: {
        width: '100%'
      },
      placeholder: t('login.passwordPlaceholder') || '请输入密码',
      prefixIcon: 'ep:lock',
      onKeyup: (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          getCode()
        }
      }
    }
  },
  {
    field: 'tool',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="flex justify-between items-center w-[100%]">
                <ElCheckbox v-model={remember.value} label={t('login.remember')} size="small" />
                <ElLink
                  type="primary"
                  underline={false}
                  onClick={() => setLoginState(LoginStateEnum.RESET_PASSWORD)}
                >
                  {t('login.forgetPassword')}
                </ElLink>
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'login',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="w-[100%]">
                <BaseButton
                  loading={loading.value}
                  type="primary"
                  class="w-[100%]"
                  onClick={getCode}
                >
                  {t('login.login')}
                </BaseButton>
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'loginOptions',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="w-[100%] mt-15px">
                <div class="flex justify-between gap-2">
                  <BaseButton class="flex-1" onClick={() => setLoginState(LoginStateEnum.MOBILE)}>
                    {t('login.btnMobile')}
                  </BaseButton>
                  <BaseButton class="flex-1" onClick={() => setLoginState(LoginStateEnum.QR_CODE)}>
                    {t('login.btnQRCode')}
                  </BaseButton>
                  <BaseButton class="flex-1" onClick={toRegister}>
                    {t('login.register')}
                  </BaseButton>
                </div>
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'other',
    component: 'Divider',
    label: t('login.otherLogin'),
    componentProps: {
      contentPosition: 'center'
    }
  },
  {
    field: 'otherIcon',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="flex justify-between w-[100%]">
                {socialList.map((item, index) => (
                  <div key={index} onClick={() => doSocialLogin(item.type)}>
                    <Icon
                      icon={item.icon}
                      size={iconSize}
                      class="cursor-pointer ant-icon"
                      color={iconColor}
                      hoverColor={hoverColor}
                    />
                  </div>
                ))}
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'helpLinks',
    component: 'Divider',
    label: '萌新必读',
    componentProps: {
      contentPosition: 'center'
    }
  },
  {
    field: 'helpLinksContent',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="w-[100%] flex justify-between">
                <ElLink href="https://doc.iocoder.cn/" target="_blank">
                  📚开发指南
                </ElLink>
                <ElLink href="https://doc.iocoder.cn/video/" target="_blank">
                  🔥视频教程
                </ElLink>
                <ElLink href="https://www.iocoder.cn/Interview/good-collection/" target="_blank">
                  ⚡面试手册
                </ElLink>
                <ElLink href="http://static.yudao.iocoder.cn/mp/Aix9975.jpeg" target="_blank">
                  🤝外包咨询
                </ElLink>
              </div>
            </>
          )
        }
      }
    }
  }
])

const iconSize = 30
const remember = ref(userStore.getRememberMe)
const { formRegister, formMethods } = useForm()
const { getFormData, getElFormExpose, setValues } = formMethods
const loading = ref(false)
const iconColor = '#999'
const hoverColor = 'var(--el-color-primary)'
const redirect = ref<string>('')
const loadingInstance = ref<ReturnType<typeof ElLoading.service>>()

// 初始化登录信息
const initLoginInfo = () => {
  const loginInfo = userStore.getLoginInfo
  if (loginInfo) {
    const { username, password } = loginInfo
    setValues({ username, password })
  }
}

// 防止重复请求的标志
const isFetchingTenant = ref(false)

// 根据域名获取租户信息
const getTenantByWebsite = async () => {
  if (tenantEnable.value && !isFetchingTenant.value) {
    isFetchingTenant.value = true
    try {
      const website = location.host
      const res = await LoginApi.getTenantByWebsite(website)
      if (res && res.data) {
        setValues({ tenantName: res.data.name })
      }
    } catch (error) {
      console.error('获取租户信息失败', error)
    } finally {
      isFetchingTenant.value = false
    }
  }
}

onMounted(() => {
  initLoginInfo()
  getTenantByWebsite()
})

watch(
  () => currentRoute.value,
  (route: RouteLocationNormalizedLoaded) => {
    redirect.value = route?.query?.redirect as string
  },
  {
    immediate: true
  }
)

// 验证码组件准备就绪
const onVerifyReady = () => {
  console.log('验证码组件准备就绪');
}

// 点击登录按钮
const getCode = async () => {
  const formRef = await getElFormExpose()
  await formRef?.validate(async (isValid) => {
    if (isValid) {
      // 显示验证码
      if (verifyRef.value) {
        try {
          captchaEnable.value = true
          await verifyRef.value.refresh()
          verifyRef.value.show()
        } catch (err) {
          console.error('显示验证码时发生错误:', err)
          message.error('验证码组件出错，请刷新页面重试')
          captchaEnable.value = false
        }
      }
    }
  })
}

// 获取租户ID
const getTenantId = async (tenantName: string) => {
  if (tenantEnable.value && tenantName) {
    const res = await LoginApi.getTenantIdByName(tenantName)
    return res?.data
  }
  return null
}

// 登录（由验证码组件的success事件触发）
const handleLogin = async (verifyResult: any) => {
  loading.value = true
  try {
    // 获取表单数据
    const formData = await getFormData<ExtendedLoginForm>()
    
    // 构造登录参数
    const loginParams = {
      username: formData.username,
      password: formData.password,
      captchaVerification: verifyResult.captchaVerification
    }
    
    // 添加租户信息
    if (formData.tenantName) {
      const tenantId = await getTenantId(formData.tenantName)
      if (tenantId) {
        setTenantId(tenantId)
        loginParams.tenantId = tenantId
      }
    }

    // 执行登录
    const res = await LoginApi.login(loginParams)

    if (res) {
      // 显示加载中
      loadingInstance.value = ElLoading.service({
        lock: true,
        text: '正在加载系统中...',
        background: 'rgba(0, 0, 0, 0.7)'
      })

      const formData = await getFormData<ExtendedLoginForm>()
      // 是否记住我
      if (unref(remember)) {
        userStore.setLoginInfo({
          username: formData.username,
          password: formData.password
        })
      } else {
        userStore.setLoginInfo(undefined)
      }
      userStore.setRememberMe(unref(remember))
      userStore.setUserInfo(res.data)

      // 判断是否为SSO登录
      if (redirect.value?.indexOf('sso') !== -1) {
        window.location.href = window.location.href.replace('/login?redirect=', '')
        return
      }

      // 是否使用动态路由
      if (appStore.getDynamicRouter) {
        await getRole()
      } else {
        await permissionStore.generateRoutes('static')
        permissionStore.getAddRouters.forEach((route) => {
          addRoute(route as RouteRecordRaw)
        })
        permissionStore.setIsAddRouters(true)
        const targetPath = redirect.value || permissionStore.addRouters[0].path
        push({ path: targetPath })
      }
    } else {
      message.error('登录失败，请重试')
    }
  } catch (error: any) {
    console.error('登录失败:', error)
    
    // 如果需要验证码，抛出特定错误
    if (error.code === 'NEED_CAPTCHA') {
      throw error
    }
    
    // 其他错误显示提示
    message.error(error.message || '登录失败，请重试')
  } finally {
    loading.value = false
    if (loadingInstance.value) {
      loadingInstance.value.close()
    }
  }
}

// 获取角色信息
const getRole = async () => {
  try {
    const res =
      appStore.getDynamicRouter && appStore.getServerDynamicRouter
        ? await LoginApi.getInfo()
        : await LoginApi.getInfo()

    if (res) {
      const routers = res.data || []
      userStore.setRoleRouters(routers)
      appStore.getDynamicRouter && appStore.getServerDynamicRouter
        ? await permissionStore.generateRoutes('server', routers).catch(() => {})
        : await permissionStore.generateRoutes('frontEnd', routers).catch(() => {})

      permissionStore.getAddRouters.forEach((route) => {
        addRoute(route as RouteRecordRaw) // 动态添加可访问路由表
      })
      permissionStore.setIsAddRouters(true)
      push({ path: redirect.value || permissionStore.addRouters[0].path })
    }
  } catch (error) {
    console.error('获取角色信息失败', error)
  }
}

// 社交登录
const doSocialLogin = async (type: number) => {
  if (type === 0) {
    message.error('此方式未配置')
    return
  }

  loading.value = true
  try {
    // 如果启用了租户，需要先获取租户ID
    if (tenantEnable.value) {
      const formData = await getFormData<ExtendedLoginForm>()
      if (formData.tenantName) {
        const tenantId = await getTenantId(formData.tenantName)
        if (!tenantId) {
          message.warning('请先输入有效的租户名称')
          return
        }
      } else {
        message.warning('请先输入租户名称')
        return
      }
    }

    // 计算重定向URI
    const redirectUri =
      location.origin +
      '/social-login?' +
      encodeURIComponent(`type=${type}&redirect=${redirect.value || '/'}`)

    // 执行社交登录重定向
    const res = await LoginApi.socialAuthRedirect(type, encodeURIComponent(redirectUri))
    if (res && res.data) {
      window.location.href = res.data
    }
  } catch (error) {
    console.error('社交登录失败', error)
  } finally {
    loading.value = false
  }
}

// 去注册页面
const toRegister = () => {
  emit('to-register')
}
</script>

<style lang="scss" scoped>
:deep(.ant-icon) {
  &:hover {
    color: var(--el-color-primary) !important;
  }
}
</style>
