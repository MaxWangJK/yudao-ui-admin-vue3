<template>
  <el-select
    :disabled="disabled"
    v-model="selectValue"
    :loading="loading"
    loading-text="数据加载中..."
    filterable
    clearable
    :popper-class="selectComId"
    v-el-select-loadmore="loadmore"
    :placeholder="placeholder"
    style="width: 100%"
    :filter-method="filterOptions"
    @change="handleEventsChange"
    @visible-change="handleVisibleChange">
    <el-option
      v-for="item in options"
      :key="item.id"
      :label="item.name"
      :value="item.id" />
  </el-select>
</template>

<script lang="ts" setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { propTypes } from '@/utils/propTypes'

defineOptions({ name: 'SelectComponent' })
const { proxy } = getCurrentInstance() as any

const props = defineProps({
  disabled: propTypes.number.def(undefined),
  modelValue: propTypes.number.def(undefined),
  placeholder: {
    type: String,
    default: '请选择'
  },
  customerList: propTypes.object.def([]), // 所有数据
})

const options = ref([]) // 显示的数据
const selectValue = ref('')
const loading = ref(false)
const allFilterEvents = ref([])

watch(() => props.modelValue, (val) => {
  selectValue.value = val
  console.log('%csrc/components/SelectCustomer/src/index.vue:48 val,', 'green', val,props.customerList);
    nextTick(() => {
      let arr = options.value.filter(v => v.id === val)
      if (!arr.length) {
        let selectItem = props.customerList.filter(v => v.id === val)
        options.value = [...options.value, ...selectItem]
      }
    })
}, { immediate: true })

watch(() => props.customerList, (val) => {
  options.value = val.slice(0, 10)
  console.log('%csrc/components/SelectCustomer/src/index.vue:60 props.customerList,4444', 'color: pink;', props.modelValue,props.customerList,4444);
  nextTick(() => {
      let arr = options.value.filter(v => v.id === props.modelValue)
      if (!arr.length) {
        let selectItem = props.customerList.filter(v => v.id === props.modelValue)
        console.log('%csrc/components/SelectCustomer/src/index.vue:65 selectItem', 'color: #007acc;', selectItem);
        options.value = [...options.value, ...selectItem]
      }
    })
}, { deep: true })

let pageNo = ref(1)
let pageSize = ref(10) 
let selectRef = ref('')
let selectComId = ref('popper' + (String(Math.random()).split('.')[1]))
const vElSelectLoadmore = {
  mounted(el, binding) {
    selectRef.value = el
    const scrollHandler = function() {
      if (this.scrollHeight - this.scrollTop <= this.clientHeight + 20) {
        binding.value && binding.value()
      }
    }
    
    nextTick(() => {
      // const selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap')
      const selectDom = document.querySelector(`.${selectComId.value} .el-select-dropdown__wrap`)
      if (selectDom) {
        // 先移除可能存在的旧监听器
        selectDom.removeEventListener('scroll', scrollHandler)
        // 添加新监听器
        selectDom.addEventListener('scroll', scrollHandler)
        // 保存引用以便卸载时使用
        el._scrollHandler = scrollHandler
      }
    })
  },
  // beforeUnmount(el) {
  //     const selectDom = document.querySelector(`.${selectComId.value} .el-select-dropdown__wrap`)
  //   if (selectDom && el._scrollHandler) {
  //     selectDom.removeEventListener('scroll', el._scrollHandler)
  //   }
  // }
}
// onMounted(() => {
//   nextTick(() => {
//     const selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap')
//     if (selectDom) {
//       const loadMores = function () {
//         if (this.scrollHeight - this.scrollTop <= this.clientHeight + 20) {
//           loadmore()
//         }
//       }
//       selectDom.addEventListener('scroll', loadMores.bind(selectDom))
//     }
//   })
// })

// onBeforeUnmount(() => {
//   const selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap')
//   if (selectDom) {
//     selectDom.removeEventListener('scroll', () => {})
//   }
// })

watch(allFilterEvents, () => {
  let startIndex = pageNo.value * pageSize.value - pageSize.value;
  let endIndex = pageNo.value * pageSize.value;
  options.value = allFilterEvents.value.slice(startIndex, endIndex);
}, { immediate: true, deep: true })

const loadmore = () => {
  console.log('%csrc/components/SelectCustomer/src/index.vue:116 123', 'color: #007acc;', 123);
  if (props.customerList.length <= options.value.length) return;
  pageNo.value++;
  nextTick(() => {
    loading.value = true;
    let startIndex = pageNo.value * pageSize.value - pageSize.value;
    let endIndex = pageNo.value * pageSize.value;
    options.value = [
      ...options.value,
      ...props.customerList.slice(startIndex, endIndex)
    ];
    loading.value = false;
  });
}

const filterOptions = (query = '') => {
  pageNo.value = 1;
  nextTick(() => {
    if (query === '') {
      allFilterEvents.value = [...props.customerList];
    } else {
      allFilterEvents.value = props.customerList.filter(item => item.name.includes(query));
    }
  });
}

const handleVisibleChange = (visible) => {
  if (!visible) {
    pageNo.value = 1;
    nextTick(() => {
      allFilterEvents.value = [...props.customerList];
    });
  }
}

const emit = defineEmits(['update:modelValue', 'change'])
const handleEventsChange = (val) => {
  emit('update:modelValue', val);
  emit('change', val);
}
</script>