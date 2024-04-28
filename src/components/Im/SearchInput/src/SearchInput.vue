<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'

//搜索框value
const inputValue = ref('')
//控制搜索结果展示
const isShowResultContent = ref(false)

//搜索相匹配的值
const querySearch = () => {
  console.log('>>>>>>>>触发搜索')
}
</script>

<template>
  <div class="search_box" ref="searchBox">
    <div>
      <el-input
        v-model.trim="inputValue"
        placeholder="搜索"
        @focus="isShowResultContent = true"
        @clear="isShowResultContent = false"
        @input="querySearch"
        :prefix-icon="Search"
        clearable
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
::v-deep .el-input__wrapper {
  box-shadow: none;
}

.search_box {
  width: 100%;
  height: 60px;
  background: #f8f8f8;
  padding: 14px 20px;
  box-sizing: border-box;
}

.resultContent {
  position: absolute;
  top: 58px;
  left: 0;
  width: 100%;
  height: calc(100% - 60px);
  background-color: #ededed;
  z-index: 888;
  overflow-y: auto;

  .search_history {
    .search_history_item {
      width: 100%;
      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 400;
      font-size: 12px;
      line-height: 17px;
      letter-spacing: 0.669643px;
      color: #000000;

      li {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        padding: 0 15px;
        background: #fff;
        margin: 1px 0;
        height: 32px;
        transition: all 0.5s;
        cursor: pointer;

        &:hover {
          background: #e5e5e5;
        }
      }
    }
  }

  .title {
    height: 32px;
    line-height: 32px;
    padding: 0 15px;
    background: #f2f2f2;
    font-weight: 400;
    font-size: 12px;
    letter-spacing: 0.342857px;
    color: #333333;
  }

  .search_history_title {
    display: flex;
    flex-direction: row;
    justify-content: space-between;

    .clear_search_history:hover {
      color: #00a0fb;
      cursor: pointer;
    }
  }

  .search_result_item {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    height: 66px;
    background: #fff;
    // padding: 0 14px;
    cursor: pointer;

    .item_left {
      padding: 0;
      margin-right: 11px;
      margin-left: 14px;
    }

    .item_main {
      // width: 25%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-around;
      height: 40px;
      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 500;
      font-size: 14px;

      .name {
        max-width: 100px;
        height: 17px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .last_msg_body {
        max-width: 100px;
        height: 17px;
        font-family: 'PingFang SC';
        font-style: normal;
        font-weight: 400;
        font-size: 12px;
        line-height: 17px;
        letter-spacing: 0.3px;
        color: #a3a3a3;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    .time {
      position: absolute;
      right: 15px;
      top: 13px;
      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 400;
      font-size: 10px;
      line-height: 14px;
      letter-spacing: 0.25px;
      color: #a3a3a3;
    }
  }
}
</style>
