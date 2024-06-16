<template>
  <div>
    <el-card shadow="never" class="mt-8px">
      <template #header>
        <div class="h-3 flex justify-between">
          <span>{{ t('workplace.notice') }}</span>
          <el-link type="primary" :underline="false">{{ t('action.more') }}</el-link>
        </div>
      </template>
      <el-skeleton :loading="loading" animated>
        <div v-for="(item, index) in notice" :key="`dynamics-${index}`">
          <div class="flex items-center">
            <el-avatar :src="avatar" :size="35" class="mr-16px">
              <img src="@/assets/imgs/avatar.gif" alt="" />
            </el-avatar>
            <div>
              <div class="text-14px">
                <Highlight :keys="item.keys">
                  {{ item.type }} : {{ item.title }}
                </Highlight>
              </div>
              <div class="mt-16px text-12px text-gray-400">
                {{ formatTime(item.date, 'yyyy-MM-dd') }}
              </div>
            </div>
          </div>
          <el-divider />
        </div>
      </el-skeleton>
    </el-card>
  </div>

  <el-row class="mt-8px" :gutter="8" justify="space-between">
    <el-col :xl="16" :lg="16" :md="24" :sm="24" :xs="24" class="mb-8px">
      <el-card shadow="never">
        <template #header>
          <div class="h-3 flex justify-between">
            <span>{{ t('workplace.toDo') }}</span>
            <el-link type="primary" :underline="false">{{ t('action.more') }}</el-link>
          </div>
        </template>
        <el-skeleton :loading="loading" animated>
          <el-row>
            <el-col v-for="item in TodoList" :key="`team-${item.name}`" :span="6" class="mb-8px">

              <div class="flex flex-col items-center">
                <el-badge :value="12" class="item">
                  <Icon :icon="item.icon" :size="40" />
                </el-badge>

                <div class="mb-8px"> {{ item.name }}</div>
                <!-- <el-link type="default" :underline="false">
                  {{ item.name }}
                </el-link> -->
              </div>

            </el-col>
          </el-row>
        </el-skeleton>
      </el-card>


    </el-col>
    <el-col :xl="8" :lg="8" :md="24" :sm="24" :xs="24" class="mb-8px">

      <el-card shadow="never">
        <template #header>
          <div class="h-3 flex justify-between">
            <span>{{ t('workplace.project') }}</span>
            <el-link type="primary" :underline="false">{{ t('action.more') }}</el-link>
          </div>
        </template>
        <el-skeleton :loading="loading" animated>
          <div v-for="(item, index) in message" :key="`dynamics-${index}`">
            <div class="flex justify-between ">
              <div class="text-14px">
                <Highlight :keys="item.keys.map((v) => t(v))">
                  {{ item.type }} : {{ item.title }}
                </Highlight>
              </div>
              <div class=" text-12px text-gray-400">
                {{ formatTime(item.date, 'yyyy-MM-dd') }}
              </div>

            </div>
            <div style="display: block;
    height: 1px;
    width: 100%;
    margin: 14px 0;
    border-top: 1px var(--el-border-color) var(--el-border-style);"></div>
          </div>
        </el-skeleton>
      </el-card>
    </el-col>
  </el-row>
</template>
<script lang="ts" setup>

import { formatTime } from '@/utils'

import { useUserStore } from '@/store/modules/user'
import type { TodoList, Notice, Message } from './types'
import * as NoticeApi from '@/api/system/notice'

defineOptions({ name: 'Home' })

const { t } = useI18n()
const userStore = useUserStore()

const loading = ref(true)
const avatar = userStore.getUser.avatar


// 获取代办
let TodoList = reactive<TodoList[]>([])
const getTodoList = async () => {
  const data = [
    {
      name: 'Github',
      icon: 'akar-icons:github-fill',
      url: 'github.io'
    },
    {
      name: 'Vue',
      icon: 'logos:vue',
      url: 'vuejs.org'
    },
    {
      name: 'Vite',
      icon: 'vscode-icons:file-type-vite',
      url: 'https://vitejs.dev/'
    },
    {
      name: 'Angular',
      icon: 'logos:angular-icon',
      url: 'github.io'
    },
    {
      name: 'React',
      icon: 'logos:react',
      url: 'github.io'
    },
    {
      name: 'Webpack',
      icon: 'logos:webpack',
      url: 'github.io'
    },
    {
      name: 'Github',
      icon: 'akar-icons:github-fill',
      url: 'github.io'
    },
    {
      name: 'Vue',
      icon: 'logos:vue',
      url: 'vuejs.org'
    },
    {
      name: 'Vite',
      icon: 'vscode-icons:file-type-vite',
      url: 'https://vitejs.dev/'
    },
    {
      name: 'Angular',
      icon: 'logos:angular-icon',
      url: 'github.io'
    },
    {
      name: 'React',
      icon: 'logos:react',
      url: 'github.io'
    },
    {
      name: 'Webpack',
      icon: 'logos:webpack',
      url: 'github.io'
    }
  ]
  TodoList = Object.assign(TodoList, data)
}

const queryParams = reactive({
  pageNo: 1,
  pageSize: 100,
  title: '',
  type: undefined,
  status: undefined
})
// 获取通知公告
let notice = reactive<Notice[]>([])
const getNotice = async () => {
  try {
    const data = await NoticeApi.getNoticePage(queryParams)
    notice = data.list
    
  } finally {
    loading.value = false
  }
  // const data = [
  //   {
  //     title: '系统升级版本',
  //     type: '通知',
  //     keys: ['通知', '升级'],
  //     date: new Date()
  //   },
  //   {
  //     title: '系统凌晨维护',
  //     type: '公告',
  //     keys: ['公告', '维护'],
  //     date: new Date()
  //   },
  //   {
  //     title: '系统升级版本',
  //     type: '通知',
  //     keys: ['通知', '升级'],
  //     date: new Date()
  //   },
  // ]
 // notice = Object.assign(notice, data)
}
//获取通知
let message = reactive<Message[]>([])

const getMsg = async () => {
  const data = [
    {
      title: '测试1',
      type: '通知',
      keys: ['通知', '升级'],
      date: new Date()
    },
    {
      title: '测试1',
      type: '通知',
      keys: ['通知'],
      date: new Date()
    },
    {
      title: '测试1',
      type: '通知',
      keys: ['通知', '升级'],
      date: new Date()
    },
    {
      title: '测试1',
      type: '通知',
      keys: ['通知', '升级'],
      date: new Date()
    },
    {
      title: '测试1',
      type: '通知',
      keys: ['通知'],
      date: new Date()
    }
  ]
  message = Object.assign(message, data)
}

const getAllApi = async () => {
  await Promise.all([
    getTodoList(),
    getNotice(),
    getMsg()
  ])
  loading.value = false
}

getAllApi()
</script>
