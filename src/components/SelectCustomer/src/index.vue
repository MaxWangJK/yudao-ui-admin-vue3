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
    placeholder="请选择"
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
import { propTypes } from '@/utils/propTypes'

defineOptions({ name: 'SelectCustomer' })
const props = defineProps({
  disabled: propTypes.number.def(undefined),
  value: propTypes.number.def(undefined),
  customerList: propTypes.object.def([]), //所有数据
})
const selectValue = ref( '')
watch(() => props.value, (val) => {
  selectValue.value = val 
}, {
  immediate: true,
});
watch(() => props.customerList, (val) => {
  options.value = val.slice(0, 10)
}, {
  deep: true,
});

let pageNo = ref(1)
let pageSize = ref(10)
const loading = ref(false);
const allFilterEvents = reactive([]);
const options = ref([]) //显示的数据
const vElSelectLoadmore = {
  beforeMount(el, binding) {
    const selectDom = document.querySelector('.event-select-poper .el-select-dropdown__wrap');
    const loadMores = function() {
      const isBase = this.scrollHeight - this.scrollTop <= this.clientHeight + 20;
      if (isBase) {
        binding.value && binding.value();
      }
    };
    el.selectDomInfo = selectDom;
    el.selectLoadMore = loadMores;
    selectDom?.addEventListener('scroll', loadMores.bind(selectDom));
  },
  beforeUnmount(el) {
    if (el.selectLoadMore) {
      el.selectDomInfo.removeEventListener('scroll', el.selectLoadMore);
      delete el.selectDomInfo;
      delete el.selectLoadMore;
    }
  }
};

watch(() => allFilterEvents, () => {
  let startIndex = pageNo.value * pageSize.value - pageSize.value;
  let endIndex = pageNo.value * pageSize.value;
  options.value = allFilterEvents.slice(startIndex, endIndex);
}, {
  immediate: true,
  deep: true
});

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
};

const filterOptions = (query = '') => {
  pageNo.value = 1;
  nextTick(() => {
    if (query === '') {
      allFilterEvents.splice(0, allFilterEvents.length, ...props.customerList);
    } else {
      allFilterEvents.splice(0, allFilterEvents.length, ...props.customerList.filter(item => item.name.includes(query)));
    }
  });
};

const handleVisibleChange = (visible) => {
  if (!visible) {
    pageNo.value = 1;
    nextTick(() => {
      allFilterEvents.splice(0, allFilterEvents.length, ...props.customerList);
    });
  }
};

const handleEventsChange = (val) => {
  console.log('update:selectValue:', val);
};

</script>