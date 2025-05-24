<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    v-loading="formLoading"
    label-width="0px"
    :inline-message="true"
    :disabled="disabled"
  >
    <el-table :data="formData" class="-mt-10px">
      <el-table-column label="序号" type="index" align="center" width="60" />
            <el-table-column label="产品名称" align="left" prop="productName" width="200" />

      <el-table-column label="产品类别" align="center" prop="category" width="160">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_CATEGORY" :value="scope.row.category" />
        </template>
      </el-table-column>
      <el-table-column label="产品明细" align="center" prop="detailType" width="240">
        <template #default="scope">
          <!-- <el-form-item :prop="`${$index}.detailType`" :rules="formRules.detailType" class="mb-0px!" v-if="!disabled"> -->
            <!-- <el-select v-model="row.detailType" placeholder="请选择状态" >
              <el-option
                v-for="dict in getIntDictOptions(DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE)"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item> -->
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_DETAIL_TYPE" :value="scope.row.detailType" />
        </template>
      </el-table-column>
      <el-table-column label="单位" align="center" min-width="80">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.CRM_PRODUCT_UNIT" :value="scope.row.productUnit" />
        </template>
      </el-table-column>
      <el-table-column label="自助下单（元）" align="center" fixed="right" min-width="100">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.onlinePrice`" :rules="formRules.onlinePrice" class="mb-0px!" v-if="!disabled">
            <el-input
              v-model="row.onlinePrice"
              oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)"
              class="!w-100%"
            />
          </el-form-item>
          <div v-else>{{row.onlinePrice}}</div>
        </template>
      </el-table-column>
      <el-table-column label="客服代订（元）" align="center" fixed="right" min-width="100">
        <template #default="{ row, $index }">
          <el-form-item :prop="`${$index}.offlinePrice`" :rules="formRules.offlinePrice" class="mb-0px!" v-if="!disabled">
            <el-input
              v-model="row.offlinePrice"
              oninput="value=value.match(/^\d+(?:\.\d{0,2})?/)"
              class="!w-100%"
            />
          </el-form-item>
          <div v-else>{{row.offlinePrice}}</div>
        </template>
      </el-table-column>
      <el-table-column label="合计(元)" prop="totalPrice"  align="center" fixed="right" min-width="100">
        <template #default="{ row }">
            {{row.totalPrice}}
        </template>
      </el-table-column>
      
    </el-table>
  </el-form>
  <el-row justify="center" class="mt-3" v-if="!disabled">
    <el-button @click="handleAdd" type="primary" round>+ 添加产品</el-button>
  </el-row>
  <!-- 表单弹窗：添加/修改 -->
  <ProductForm ref="productRef" @success="getList" />
</template>
<script setup lang="ts">
import { ref, watch, onMounted, defineProps, defineExpose, reactive } from 'vue';
import * as ProductApi from '@/api/crm/product';
import { erpPriceInputFormatter, erpPriceMultiply } from '@/utils';
import ProductForm from '@/components/product/index.vue'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict';


const formLoading = ref(false); // 表单的加载中
const formData = ref([]); // 表单数据
const listData = ref([])
const formRules = reactive({
  detailType: [{ required: true, message: '产品明细不能为空', trigger: 'blur' }],
  productId: [{ required: true, message: '产品不能为空', trigger: 'blur' }],
  businessPrice: [{ required: true, message: '合同价格不能为空', trigger: 'blur' }],
  onlinePrice: [{ required: true, message: '线上价格（元）不能为空', trigger: 'blur' }],
  offlinePrice: [{ required: true, message: '线下价格（元）不能为空', trigger: 'blur' }]
});
const formRef = ref(null); // 表单 Ref
const productList = ref<ProductApi.ProductVO[]>([]); // 产品列表
const props = defineProps<{
  products: any[]; // 确保 products 是一个数组
  disabled: boolean; // 确保 disabled 是一个布尔值
  productsTypeList: any[]
}>();
// 初始化设置产品项
watch(
  () => props.products,
  (val) => {
    formData.value = val || []; // 确保 formData 是一个数组
    // listData.value = JSON.parse(JSON.stringify(formData.value))
  },
  { immediate: true }
);

watch(
  () => props.productsTypeList,
  (val) => {
    listData.value = val || []; // 确保 formData 是一个数组
  },
  { immediate: true }
);

// 监听合同产品变化，计算合同产品总价
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
watch(
  () => formData.value,
  (val) => {
    if (!val || val.length === 0) {
      return;
    }
    // 循环处理
    val.forEach((item) => {
      if (item.offlinePrice != null && item.onlinePrice != null) {
        item.totalPrice = Number(item.offlinePrice) + Number(item.onlinePrice);
      } else {
        item.totalPrice = 0;
      }
    });
    // emit('success', formData.value)

  },
  { deep: true }
);

// 新增按钮操作
// const handleAdd = () => {
//   const newRow = {
//     id: undefined,
//     productId: undefined,
//     productName: undefined,
//     productUnit: undefined, // 产品单位
//     productNo: undefined, // 产品条码
//     productPrice: undefined, // 产品价格
//     onlinePrice: undefined, // 线上价格
//     offlinePrice: undefined, // 线下价格
//     totalPrice: undefined, // 总价
//     businessPrice: undefined, // 合同价格
//     count: 1 // 默认数量为 1
//   };
//   formData.value.push(newRow);
// };
const getList = (val: []) => {
  for(let i = formData.value.length - 1; i >= 0; i--) {
    let obj = formData.value[i]
    if(!val.some(v => v.id === obj.productId)) formData.value.splice(i, 1)
  }
  val.forEach(item => {
    if(!formData.value.some(v => v.productId === item.id)) {
      formData.value.push({
        "productId": item.id,
        "category": item.category,
        "productName": item.name,
        "detailType": item.detailType,
        "productUnit": item.unit,
        "onlinePrice": '',
        "offlinePrice": ''
      })
    }
  })
  listData.value = JSON.parse(JSON.stringify(formData.value))
  console.log('%csrc/views/crm/business/components/BusinessProductForm.vue:170 listData', 'color: #007acc;', listData.value);
  emit('success', formData.value)

}
const productRef = ref() // 表单 Ref
const handleAdd = () => {
  productRef.value.open(formData.value)
}

// 删除按钮操作
const handleDelete = (index: number) => {
  formData.value.splice(index, 1);
};

// 处理产品变更
const onChangeProduct = (productId, row) => {
  const product = productList.value.find((item) => item.id === productId);
  if (product) {
    row.productId = product.id;
    row.productName = product.name;
    row.productCategoryId = product.categoryId; // 假设产品数据中有分类编号
    row.productUnit = product.unit;
    row.onlinePrice = product.onlinePrice;
    row.offlinePrice = product.offlinePrice;
    row.totalPrice = product.onlinePrice + product.offlinePrice; // 计算总价
    row.productNo = product.no;
    row.productPrice = product.price;
    row.businessPrice = product.price;
  }
};

// 表单校验
const validate = () => {
  return formRef.value.validate()
};

const getData = (val) => {
  
  let newArrList = []
  for(let i = 0; i < val.length; i++) {
    let item = val[i]
    let newArr = listData.value.filter(v => v.category === item)
    newArrList = [...newArrList, ...newArr]
  }
  formData.value = newArrList

  console.log('%csrc/views/crm/business/components/BusinessProductForm.vue:215 listData.value', 'color: #007acc;',!val.length, listData.value);
if(!val.length) {
    console.log('%csrc/views/crm/business/components/BusinessProductForm.vue:208 121212', 'color: #007acc;', 121212);
    return formData.value = JSON.parse(JSON.stringify(listData.value))
  }
  console.log('%csrc/views/crm/business/components/BusinessProductForm.vue:218 formData.value', 'color: #007acc;', formData.value);
};
defineExpose({ validate, getData });

// 初始化
onMounted(async () => {
  productList.value = await ProductApi.getProductSimpleList();
});
</script>
