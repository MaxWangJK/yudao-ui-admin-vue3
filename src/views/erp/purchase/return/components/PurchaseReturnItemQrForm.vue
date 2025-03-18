<template>
  <Dialog v-model="dialogVisible" title="二维码列表" width="60%">

    <el-form ref="formRef" label-width="100px">
      <el-row :gutter="20">
        <el-col :span="20">
          <el-form-item label="二维码" prop="no">
            <el-input v-model="qr" ref="qrInputRef" placeholder="扫描二维码" @keyup.enter="handleQrEnter" />
          </el-form-item>
        </el-col>
        <el-form-item v-show="false" label="隐藏字段">
          <el-input v-model="qrHiden" placeholder="隐藏字段" @keyup.enter="handleQrEnter" />
        </el-form-item>
      </el-row>

      <ContentWrap>
        <el-table :data="qrCodeRowList">
          <!-- 序号 -->
          <el-table-column label="序号" type="index" align="center" width="60" />
          <el-table-column prop="qr" label="二维码" />
          <el-table-column prop="warehouseName" label="仓库" />
          <el-table-column prop="warehouseLocationName" label="货位" />
          <el-table-column prop="productName" label="产品名称" />
          <el-table-column prop="productUnitName" label="产品单位" />
          <!-- 操作列 -->
          <el-table-column label="操作">
            <template #default="scope">
              <el-button @click="deleteRow(scope.$index)" link>
                —
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </ContentWrap>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="submitQr">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script lang="ts" setup>
import { ref, defineProps, defineEmits } from 'vue';
import {
  matchRulesFromDictOptions
} from '@/utils'
import { PurchaseReturnItemsQrApi } from '@/api/erp/purchase/return/purchasereturnitemsqr/index';

const props = defineProps({
  currentRow: {
    type: Object,
    required: true
  },
  currentRowIndex: {
    type: Number,
    required: true
  }
});
// 监听 currentRowIndex 的变化
watch(() => props.currentRowIndex, (newIndex) => {
  // 在这里处理 currentRowIndex 变化的逻辑
  console.log('currentRowIndex 已更新为:', newIndex);
});

const formRef = ref();
const qr = ref('');
const qrHiden = ref('');
// 新增 ref 用于获取输入框 DOM 元素
const qrInputRef = ref(null);

const emits = defineEmits(['submit-data', 'close']);

const dialogVisible = ref(false);
const qrCodeRowList = ref([]);
const message = useMessage() // 消息弹窗


const open =  async (row,index)=>{
  // 当 currentRow 变化时，更新 qrCodeRowList
  qrCodeRowList.value = [];
  if (row.qrcodes) {
    row.qrcodes.split('\n').forEach((item) => {
      const newRow = { ...row, qr: item };
      qrCodeRowList.value.push(newRow);
    });
  }

  dialogVisible.value = true;
};

const close = () => {
  dialogVisible.value = false;
  emits('close');
};

/** 提交扫码 */
const submitQr = async () => {
  // 扫码内容不能为空
  if (qrCodeRowList.value.length === 0) {
    message.warning('请扫描二维码');
    return;
  }
  //判断二维码数与数量是否一致
  if (qrCodeRowList.value.length !== props.currentRow.count) {
    message.warning('扫码数量与数量不一致');
    return;
  }
  // 找到当前行在 formData 中的索引
  const index = props.currentRowIndex; // 获取当前行的索引
  // 触发自定义事件 'submit-data' 并传递 qrCodeRowList 数据
  emits('submit-data', qrCodeRowList.value, index);
  dialogVisible.value = false;


};

// 处理二维码输入
const handleQrEnter = () => {

  if (!matchRulesFromDictOptions(qr.value)) {
    // 提示用户输入的二维码格式不正确
    message.warning('二维码格式不正确');

    return;
  }
  //将二维码填充到传入的当行数据中，并作为元素添加到列表中
  const newRow = { ...props.currentRow, qr: qr.value };
  qrCodeRowList.value.push(newRow);
  // 清空输入框
  qr.value = '';
  // 让光标聚焦到输入框
  if (qrInputRef.value) {
    qrInputRef.value.focus();
  }
};

// 删除行的方法
const deleteRow = (index: number) => {
  qrCodeRowList.value.splice(index, 1);
};

defineExpose({
  open,
  close
});
</script>