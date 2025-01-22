<template>
  <div class="style-library">
    <div class="style-list">
      <div v-for="(style, index) in styles" 
           :key="index" 
           class="style-item"
           @click="applyStyle(style)">
        <div class="style-preview" :style="getPreviewStyle(style)">
          <div class="style-name">{{ style.name }}</div>
          <div class="preview-node start-node" :style="getStartEndStyle(style)">开始</div>
          <div class="preview-node process-node" :style="style.nodeStyle">处理</div>
          <div class="preview-node end-node" :style="getStartEndStyle(style)">结束</div>
          <svg class="preview-edges" width="100%" height="100%">
            <defs>
              <marker :id="'arrow-' + index" 
                     viewBox="0 0 10 10" 
                     refX="9" 
                     refY="5"
                     markerWidth="4" 
                     markerHeight="4"
                     orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" :fill="style.edgeStyle.strokeColor"/>
              </marker>
            </defs>
            <path :style="getEdgeStyle(style, index)" d="M56,40 L102,40" />
            <path :style="getEdgeStyle(style, index)" d="M140,40 L194,40" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { flowEventBus } from '../../events'

export default {
  name: 'StyleLibrary',
  data() {
    return {
      styles: [
        {
          name: '经典蓝',
          nodeStyle: {
            backgroundColor: '#e3f2fd',
            borderColor: '#2196f3',
            color: '#1976d2'
          },
          edgeStyle: {
            strokeColor: '#2196f3',
            strokeWidth: 2
          }
        },
        {
          name: '商务灰',
          nodeStyle: {
            backgroundColor: '#f5f5f5',
            borderColor: '#9e9e9e',
            color: '#616161'
          },
          edgeStyle: {
            strokeColor: '#9e9e9e',
            strokeWidth: 1
          }
        },
        {
          name: '活力橙',
          nodeStyle: {
            backgroundColor: '#fff3e0',
            borderColor: '#ff9800',
            color: '#f57c00'
          },
          edgeStyle: {
            strokeColor: '#ff9800',
            strokeWidth: 2
          }
        },
        {
          name: '清新绿',
          nodeStyle: {
            backgroundColor: '#e8f5e9',
            borderColor: '#4caf50',
            color: '#2e7d32'
          },
          edgeStyle: {
            strokeColor: '#4caf50',
            strokeWidth: 2
          }
        },
        {
          name: '科技紫',
          nodeStyle: {
            backgroundColor: '#f3e5f5',
            borderColor: '#9c27b0',
            color: '#6a1b9a'
          },
          edgeStyle: {
            strokeColor: '#9c27b0',
            strokeWidth: 2
          }
        },
        {
          name: '暗夜黑',
          nodeStyle: {
            backgroundColor: '#424242',
            borderColor: '#212121',
            color: '#ffffff'
          },
          edgeStyle: {
            strokeColor: '#757575',
            strokeWidth: 2
          }
        },
        {
          name: '珊瑚红',
          nodeStyle: {
            backgroundColor: '#ffebee',
            borderColor: '#f44336',
            color: '#c62828'
          },
          edgeStyle: {
            strokeColor: '#f44336',
            strokeWidth: 2
          }
        },
        {
          name: '海洋蓝',
          nodeStyle: {
            backgroundColor: '#e0f7fa',
            borderColor: '#00bcd4',
            color: '#006064'
          },
          edgeStyle: {
            strokeColor: '#00bcd4',
            strokeWidth: 2
          }
        },
        {
          name: '柔和粉',
          nodeStyle: {
            backgroundColor: '#fce4ec',
            borderColor: '#e91e63',
            color: '#ad1457'
          },
          edgeStyle: {
            strokeColor: '#e91e63',
            strokeWidth: 2
          }
        },
        {
          name: '极光绿',
          nodeStyle: {
            backgroundColor: '#e8f5e9',
            borderColor: '#4caf50',
            color: '#2e7d32'
          },
          edgeStyle: {
            strokeColor: '#9c27b0',
            strokeWidth: 2
          }
        },
        {
          name: '日落橙',
          nodeStyle: {
            backgroundColor: '#fff3e0',
            borderColor: '#ff9800',
            color: '#e65100'
          },
          edgeStyle: {
            strokeColor: '#2196f3',
            strokeWidth: 2
          }
        },
        {
          name: '深海蓝',
          nodeStyle: {
            backgroundColor: '#e3f2fd',
            borderColor: '#1976d2',
            color: '#0d47a1'
          },
          edgeStyle: {
            strokeColor: '#4caf50',
            strokeWidth: 2
          }
        },
        {
          name: '霓虹紫',
          nodeStyle: {
            backgroundColor: '#f3e5f5',
            borderColor: '#9c27b0',
            color: '#4a148c'
          },
          edgeStyle: {
            strokeColor: '#ff9800',
            strokeWidth: 2
          }
        },
        {
          name: '薄暮红',
          nodeStyle: {
            backgroundColor: '#ffebee',
            borderColor: '#f44336',
            color: '#b71c1c'
          },
          edgeStyle: {
            strokeColor: '#00bcd4',
            strokeWidth: 2
          }
        },
        {
          name: '青玉白',
          nodeStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#00bcd4',
            color: '#006064'
          },
          edgeStyle: {
            strokeColor: '#ff4081',
            strokeWidth: 2
          }
        }
      ]
    }
  },
  methods: {
    applyStyle(style) {
      flowEventBus.emit('apply-graph-style', style)
    },
    getPreviewStyle(style) {
      return {
        backgroundColor: '#ffffff',
        padding: '10px',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    },
    getStartEndStyle(style) {
      return {
        ...style.nodeStyle,
        borderRadius: '50%',
        width: '36px',
        height: '36px',
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px'
      }
    },
    getEdgeStyle(style, index) {
      return {
        stroke: style.edgeStyle.strokeColor,
        strokeWidth: style.edgeStyle.strokeWidth,
        fill: 'none',
        markerEnd: `url(#arrow-${index})`
      }
    }
  }
}
</script>

<style scoped>
.style-library {
  position: absolute;  /* 添加绝对定位 */
  top: 0;
  right: 0;
  bottom: 0;
  width: 280px;  /* 设置固定宽度 */
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
  border-left: 1px solid #e4e7ed;  /* 添加左边框 */
  z-index: 100;  /* 确保在其他元素上层 */
}

.style-list {
  flex: 1;
  padding: 2px;
  overflow-y: auto;
  overflow-x: hidden;
  height: 100%;  /* 确保高度填满 */
  box-sizing: border-box;  /* 确保padding不会增加实际高度 */
}

.style-item {
  margin-bottom: 2px;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #fff;  /* 添加白色背景 */
  border-radius: 4px;  /* 添加圆角 */
}

.style-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.style-preview {
  height: 60px;
  position: relative;
  background-color: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.style-name {
  position: absolute;
  top: 4px;
  right: 8px;
  font-size: 12px;
  color: #666;
  background-color: rgba(255, 255, 255, 0.9);  /* 半透明背景 */
  padding: 2px 6px;
  border-radius: 2px;
  z-index: 2;
}

.preview-node {
  position: relative;
  padding: 3px 8px;
  border-radius: 4px;
  border-width: 1px;
  border-style: solid;
  font-size: 12px;
  text-align: center;
  min-width: 40px;
  white-space: nowrap;
  z-index: 1;
}

.start-node {
  margin-left: 20px;
  min-width: 36px;
}

.process-node {
  min-width: 40px;
}

.end-node {
  margin-right: 20px;
  min-width: 36px;
}

.preview-edges {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

/* 自定义滚动条样式 */
.style-list::-webkit-scrollbar {
  width: 6px;
}

.style-list::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.style-list::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.style-list::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style> 