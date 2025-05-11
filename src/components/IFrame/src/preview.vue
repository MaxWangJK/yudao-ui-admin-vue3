<template>

  <ContentWrap :bodyStyle="{ padding: '0px' }" class="!mb-0">
    <IFrame :src="src" />
  </ContentWrap>
</template>
<script lang="ts" setup>

defineOptions({ name: 'previewDoc' })

const { query } = useRoute() // 查询参数
const src = ref('')
console.log('%csrccomponents/IFrame/src/preview.vue:13 query.fileExtension', 'color: #007acc;', query.src);
if(query.type === 'pdf') {
  src.value = decodeURIComponent(query.src)
} else {
  src.value = 'https://view.officeapps.live.com/op/embed.aspx?src='+query.src
}

</script>
