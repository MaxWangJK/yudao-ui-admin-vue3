<template>
	<doc-alert title="上传下载" url="https://doc.iocoder.cn/file/" />
	<!-- 搜索 -->
	<div v-if="!showWindow">
	  <ContentWrap>
		<el-form
		  class="-mb-15px"
		  :model="queryParams"
		  ref="queryFormRef"
		  :inline="true"
		  label-width="68px"
		>
		  <el-form-item label="文件路径" prop="path">
			<el-input
			  v-model="queryParams.path"
			  placeholder="请输入文件路径"
			  clearable
			  @keyup.enter="handleQuery"
			  class="!w-240px"
			/>
		  </el-form-item>
		  <el-form-item label="文件类型" prop="type" width="80">
			<el-input
			  v-model="queryParams.type"
			  placeholder="请输入文件类型"
			  clearable
			  @keyup.enter="handleQuery"
			  class="!w-240px"
			/>
		  </el-form-item>
		  <el-form-item label="创建时间" prop="createTime">
			<el-date-picker
			  v-model="queryParams.createTime"
			  value-format="YYYY-MM-DD HH:mm:ss"
			  type="daterange"
			  start-placeholder="开始日期"
			  end-placeholder="结束日期"
			  :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
			  class="!w-240px"
			/>
		  </el-form-item>
		  <el-form-item>
			<el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
			<el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
			<el-button type="primary" plain @click="openForm">
			  <Icon icon="ep:upload" class="mr-5px" /> 上传文件
			</el-button>
			<el-button @click="updateShow"><Icon icon="ep:folder-opened" class="mr-5px" /> 窗口显示</el-button>
		  </el-form-item>
		</el-form>
	  </ContentWrap>
	  
	  <!-- 列表 -->
	  <ContentWrap>
		<el-table v-loading="loading" :data="list">
		  <el-table-column label="文件名" align="center" prop="name" :show-overflow-tooltip="true" />
		  <el-table-column label="文件路径" align="center" prop="path" :show-overflow-tooltip="true" />
		  <el-table-column label="URL" align="center" prop="url" :show-overflow-tooltip="true" />
		  <el-table-column
			label="文件大小"
			align="center"
			prop="size"
			width="120"
			:formatter="fileSizeFormatter"
		  />
		  <el-table-column label="文件类型" align="center" prop="type" width="180px" />
		  <el-table-column label="文件内容" align="center" prop="url" width="110px">
			<template #default="{ row }">
			  <el-image
				v-if="row.type.includes('image')"
				class="h-80px w-80px"
				lazy
				:src="row.url"
				:preview-src-list="[row.url]"
				preview-teleported
				fit="cover"
			  />
			  <el-link
				v-else-if="row.type.includes('pdf')"
				type="primary"
				:href="row.url"
				:underline="false"
				target="_blank"
				>预览</el-link
			  >
			  <el-link v-else type="primary" download :href="row.url" :underline="false" target="_blank"
				>下载</el-link
			  >
			</template>
		  </el-table-column>
		  <el-table-column
			label="上传时间"
			align="center"
			prop="createTime"
			width="180"
			:formatter="dateFormatter"
		  />
		  <el-table-column label="操作" align="center">
			<template #default="scope">
			  <el-button link type="primary" @click="copyToClipboard(scope.row.url)">
				复制链接
			  </el-button>
			  <el-button
				link
				type="danger"
				@click="handleDelete(scope.row.id)"
				v-hasPermi="['infra:file:delete']"
			  >
				删除
			  </el-button>
			</template>
		  </el-table-column>
		</el-table>
		<!-- 分页 -->
		<Pagination
		  :total="total"
		  v-model:page="queryParams.pageNo"
		  v-model:limit="queryParams.pageSize"
		  @pagination="getList"
		/>
	  </ContentWrap>
	</div>
	<div v-else>
	  <ContentWrap>
		<div>
			<el-form class="-mb-15px" :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px">
			  <el-form-item label="文件名称" prop="path">
				<el-input
				  v-model="queryParams.name"
				  placeholder="请输入文件名称"
				  clearable
				  @keyup.enter="handleQuery"
				  class="!w-240px"
				/>
			  </el-form-item>
			  <el-form-item label="文件类型" prop="type" width="80">
				<el-input
				  v-model="queryParams.type"
				  placeholder="请输入文件类型"
				  clearable
				  @keyup.enter="handleQuery"
				  class="!w-240px"
				/>
			  </el-form-item>
			  <el-form-item label="创建时间" prop="createTime">
				<el-date-picker
				  v-model="queryParams.createTime"
				  value-format="YYYY-MM-DD HH:mm:ss"
				  type="daterange"
				  start-placeholder="开始日期"
				  end-placeholder="结束日期"
				  :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
				  class="!w-240px"
				/>
			  </el-form-item>
			  <el-form-item>
				<el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
				<el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
				<el-button type="primary" plain @click="openForm">
				  <Icon icon="ep:upload" class="mr-5px" /> 上传文件
				</el-button>
				<el-button @click="createFolder"><Icon icon="ep:folder-add" class="mr-5px" /> 新文件夹</el-button>
				<el-button @click="updateShow"><Icon icon="fa-solid:list" class="mr-5px" /> 列表显示</el-button>
			  </el-form-item>
			</el-form>
		</div>
		<div>
			
		</div>
	  </ContentWrap>
	  <!-- 窗口显示 -->
		<ContentWrap>
			<div>
				<span v-for="item in nowPath" :key="item.id">
					<el-button type="text" @click="beforeGetList(item.id)"> {{item.name}} / </el-button>
				</span>
				<div v-loading="loading" style="margin-top: 10px;user-select: none;">
					<div v-for="item in list" :key="item.id" style="display: inline-block;cursor: pointer;">
						<div v-if="item.type==='folder'" style="margin-left: 15px;display: inline-block;cursor: pointer;">
							<IconForFiles :type="item.type" :fileName="item.name" :width='100'
								:height='100' :fontSize="14" @click="beforeGetList(item)" @contextmenu.prevent="beforeOperate(item)"/>
						</div>
					</div>
					<div v-for="item in list" :key="item.id" style="display: inline-block;cursor: pointer;">
						<div v-if="item.type!=='folder'" style="margin-left: 15px;display: inline-block;cursor: pointer;">
							<IconForFiles :src="item.type" :fileName="item.name" :width='100'
								:height='100' :fontSize="14" @click="beforeGetList(item)" @contextmenu.prevent="beforeOperate(item)"/>
						</div>
					</div>
				</div>
			</div>
		</ContentWrap>
	</div>
	
	

	<!-- 表单弹窗：添加/修改 -->
	<FileForm ref="formRef" @success="getList" />
</template>
<script lang="ts" setup>
import { fileSizeFormatter } from '@/utils'
import { dateFormatter } from '@/utils/formatTime'
import * as FileApi from '@/api/infra/file'
import FileForm from './FileForm.vue'
import IconForFiles from './IconForFiles.vue'

defineOptions({ name: 'InfraFile' })

const showWindow = ref(false)
const parentId = ref(showWindow.value ? 0 : -1)

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数据
const nowPath = ref([{id:0,name:"根目录"}])
const fileInfo = ref({}) // 单个文件信息
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  parentId: parentId.value,
  name: undefined,
  type: undefined,
  path: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
	if (!showWindow.value) {
		const data = await FileApi.getFilePage(queryParams)
		list.value = data.list
		total.value = data.total
	} else {
		list.value = await FileApi.getFileList(queryParams)
	}
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = () => {
  formRef.value.open(queryParams.parentId)
}

/** 复制到剪贴板方法 */
const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text).then(() => {
    message.success('复制成功')
  })
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await FileApi.deleteFile(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 初始化 **/
onMounted(() => {
  getList()
})

const updateShow = () => {
	showWindow.value = !showWindow.value
	if (showWindow.value) {
		if (parentId.value === -1) {
			parentId.value = 0
		}
		queryParams.parentId = parentId.value
	} else {
		parentId.value = queryParams.parentId
		queryParams.parentId = -1
	}
	getList()
}

const createFolder = async () => {
	ElMessageBox.prompt('请输入文件名', 'Tip', {
	    confirmButtonText: '确定',
	    cancelButtonText: '取消',
	    inputPattern:
	      /^.+$/,
	    inputErrorMessage: '请输入合法的文件夹名称',
	}).then( async ({ value }) => {
		const params = {
			parentId: queryParams.parentId,
			name: value,
			url: "/",
			path: "/",
			configId: 0,
			size: 1,
			type: "folder"
		}
		await FileApi.createFile(params)
		ElMessage({
			type: 'success',
			message: `创建文件夹成功`,
		})
		getList()
	})
	.catch(() => {
		ElMessage({
			type: 'info',
			message: '创建文件夹失败',
		})
	})
}

// 获取文件列表前的操作
const beforeGetList = (target) => {
	if(typeof target == 'number') {
		let isTrue = false
		for(let i = 0; i < nowPath.value.length; i++) {
			if(isTrue) {
				nowPath.value.splice(i, 9999999)
			} else {
				if(nowPath.value[i].id === target) {
					isTrue = true
					parentId.value = target
					queryParams.parentId = target
				}
			}
		}
		getList()
	} else if (target.type === 'folder') {
		parentId.value = target.id
		queryParams.parentId = target.id
		nowPath.value.push(target)
		getList()
	} else {
		console.log('target', target)
		const link = document.createElement('a')
		link.href = target.url
		link.download = target.name
		link.target = '_blank'
		link.style.display = 'none'
		document.body.append(link)
		link.click()
		message.success("开始下载文件")
	}
}

const getNowPath = () => {
	let path = ''
	for (let i = 0; i < nowPath.value.length; i++) {
		path += nowPath.value[i] + '/'
	}
	return path
}

const beforeOperate = (item) => {
	target.value = item
	getTargetFileInfo(item.name)
}

const getTargetFileInfo = (item) => {
	fileInfo.value = item
}
	
	
	
	
	
	
	
	
	
</script>
