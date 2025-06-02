<template>
  <div>
    <div class="flex items-start justify-between">
      <div>
        <el-col>
          <el-row>
            <span class="text-xl font-bold">{{ contact.name }}</span>
          </el-row>
        </el-col>
      </div>
      <div>
        <!-- 右上：按钮 -->
        <slot></slot>
      </div>
    </div>
  </div>
  <ContentWrap class="mt-10px">
    <el-descriptions :column="4" direction="horizontal" class="mb-10px">
      <el-descriptions-item label="客户名称:">{{ contact.customerName }}</el-descriptions-item>
      <el-descriptions-item label="职务:">{{ contact.post }}</el-descriptions-item>
      <el-descriptions-item label="手机:">{{ contact.mobile }}</el-descriptions-item>
      <el-descriptions-item label="电话:">{{ contact.telephone }}</el-descriptions-item>
      <el-descriptions-item label="邮箱:">{{ contact.email }}</el-descriptions-item>
      <el-descriptions-item label="QQ:">{{ contact.qq }}</el-descriptions-item>
      <el-descriptions-item label="微信:">{{ contact.wechat }}</el-descriptions-item>
      <el-descriptions-item label="地址:">
        {{ contact.areaName }} {{ contact.detailAddress }}
      </el-descriptions-item>
      <el-descriptions-item label="职务:">{{ contact.post }}</el-descriptions-item>
      <el-descriptions-item label="主要联系人:">
        <dict-tag :type="DICT_TYPE.INFRA_BOOLEAN_STRING" :value="contact.master" />
      </el-descriptions-item>
      <el-descriptions-item label="性别:">
        <dict-tag :type="DICT_TYPE.SYSTEM_USER_SEX" :value="contact.sex" />
      </el-descriptions-item>
      <el-descriptions-item label="备注:">{{ contact.remark }}</el-descriptions-item>
    </el-descriptions>
  </ContentWrap>
</template>
<script lang="ts" setup>
import * as ContactApi from '@/api/crm/contact'
import { formatDate } from '@/utils/formatTime'
import { DICT_TYPE } from '@/utils/dict'

const { contact } = defineProps<{ contact: ContactApi.ContactVO }>()
</script>
