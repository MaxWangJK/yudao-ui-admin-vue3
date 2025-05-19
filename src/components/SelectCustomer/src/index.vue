<template>
  <el-select
    :disabled="disabled"
    v-model="selectValue"
    :loading="loading"
    loading-text="数据加载中..."
    filterable
    clearable
    popper-class="event-select-poper"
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

defineOptions({ name: 'SelectCustomer' })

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
  let arr = options.value.filter(v => v.id === val)
  if (!arr.length) {
    let selectItem = props.customerList.filter(v => v.id === val)
    options.value = [...options.value, ...selectItem]
  }
}, { immediate: true })

watch(() => props.customerList, (val) => {
  options.value = val.slice(0, 10)
}, { deep: true })

let pageNo = ref(1)
let pageSize = ref(10)

const vElSelectLoadmore = {
  beforeMount(el, binding) {
    let selectDom = null;
    nextTick(() => {
      selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap');
      if (selectDom) {
        const loadMores = function () {
          if (this.scrollHeight - this.scrollTop <= this.clientHeight + 20) {
            binding.value && binding.value();
          }
        };
        el.selectLoadMore = loadMores;
        selectDom.addEventListener('scroll', loadMores.bind(selectDom));
      }
    });
  },
  beforeUnmount(el) {
    if (el.selectLoadMore) {
      const selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap');
      if (selectDom) {
        selectDom.removeEventListener('scroll', el.selectLoadMore);
      }
      delete el.selectLoadMore;
    }
  }
}

watch(allFilterEvents, () => {
  let startIndex = pageNo.value * pageSize.value - pageSize.value;
  let endIndex = pageNo.value * pageSize.value;
  options.value = allFilterEvents.value.slice(startIndex, endIndex);
}, { immediate: true, deep: true })

const loadmore = () => {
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