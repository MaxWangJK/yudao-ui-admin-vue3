<template>
  <div class="signature-container">
    <h5>请在下方框内签名</h5>
    <div class="signature-pad-container">
      <VueSignaturePad
        width="300px"
        height="150px"
        ref="signaturePad"
      />
    </div>
    <div class="signature-actions">
      <el-button type="button" @click="close">取消</el-button>
      <el-button type="button" @click="clear">清除</el-button>
      <el-button type="button" @click="save">保存签名</el-button>
    </div>
    <!-- <div v-if="signatureUrl" class="signature-preview">
      <el-image :src="signatureUrl" alt="签名预览" />
    </div> -->
  </div>
</template>

<script setup>
import { ref } from 'vue';

const signaturePad = ref(null);
const signatureUrl = ref('');

const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const save = () => {
  const { isEmpty, data } = signaturePad.value.saveSignature();
  if (!isEmpty) {
    console.log(data); // 输出签名的 Base64 数据
    // signatureUrl.value = data;
    emit('success', data)
  } else {
    alert('请先签名');
  }
};

const close = () => {
    emit('close')

}

const clear = () => {
  signaturePad.value.clearSignature();
  signatureUrl.value = '';
};
</script>

<style scoped>
.signature-container {
  max-width: 800px;
  margin: 0 auto;
}

.signature-pad-container {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin-bottom: 20px;
}

.signature-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 20px;
}

.signature-preview {
  margin-top: 20px;
  text-align: center;
}
</style>