<template>

  <ContentWrap :bodyStyle="{ padding: '0px' }" class="!mb-0">
    <IFrame :src="src" />
  </ContentWrap>
</template>
<script lang="ts" setup>

defineOptions({ name: 'previewDoc' })

const { query } = useRoute() // 查询参数


const src = ref('https://view.officeapps.live.com/op/embed.aspx?src='+query.src)

</script>
