<!-- 跟进记录页面 -->
<template>
  <div class="followup-page-container">
    <FollowUpList :biz-type="bizType" :biz-id="bizId" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import FollowUpList from './components/FollowUpList.vue'

export default defineComponent({
  name: 'CrmStationFollowUpPage',
  components: { FollowUpList },
  data() {
    return {
      bizType: 9, 
      bizId: undefined as number | undefined 
    }
  }
})
</script>

<style scoped>
.followup-page-container {
  padding: 24px;
  background: #f5f7fa;
  min-height: 100vh;
}
</style>
