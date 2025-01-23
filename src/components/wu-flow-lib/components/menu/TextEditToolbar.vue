<template>
    <div class="text-edit-toolbar" 
         v-show="visible" 
         :style="position">
        <!-- 字体选择 -->
        <el-select v-model="localStyle.fontFamily" 
                   size="small" 
                   @change="handleStyleChange('fontFamily')">
            <el-option v-for="font in fontFamilies"
                       :key="font"
                       :label="font"
                       :value="font"
                       :style="{ fontFamily: font }">
                {{ font }}
            </el-option>
        </el-select>

        <!-- 字号选择 -->
        <el-select v-model="localStyle.fontSize" 
                   size="small"
                   @change="handleStyleChange('fontSize')">
            <el-option v-for="size in fontSizes"
                       :key="size"
                       :label="`${size}px`"
                       :value="size">
                {{ size }}px
            </el-option>
        </el-select>

        <!-- 文字颜色 -->
        <el-color-picker v-model="localStyle.fontColor"
                         size="small"
                         @change="handleStyleChange('fontColor')" />

        <!-- 加粗按钮 -->
        <el-button size="small"
                   :type="localStyle.fontWeight === 'bold' ? 'primary' : 'default'"
                   @click="toggleFontWeight">
            B
        </el-button>

        <!-- 下划线按钮 -->
        <el-button size="small"
                   :type="localStyle.textDecoration === 'underline' ? 'primary' : 'default'"
                   @click="toggleTextDecoration">
            U
        </el-button>
    </div>
</template>

<script>
import { flowEventBus } from '../../events'

export default {
    name: 'TextEditToolbar',
    props: {
        visible: {
            type: Boolean,
            default: false
        },
        position: {
            type: Object,
            default: () => ({ top: '0px', left: '0px' })
        },
        currentStyle: {
            type: Object,
            default: () => ({
                fontFamily: 'Arial',
                fontSize: 14,
                fontColor: '#000000',
                fontWeight: 'normal',
                textDecoration: 'none'
            })
        }
    },
    data() {
        return {
            localStyle: { ...this.currentStyle },
            fontSizes: [12, 14, 16, 18, 20, 24, 28, 32],
            fontFamilies: ['Arial', 'Times New Roman', '微软雅黑', '宋体', 'Helvetica']
        }
    },
    watch: {
        currentStyle: {
            handler(newStyle) {
                this.localStyle = { ...newStyle }
            },
            deep: true
        }
    },
    methods: {
        handleStyleChange(property) {
            flowEventBus.emit('update-text-style', {
                [property]: this.localStyle[property]
            })
        },
        toggleFontWeight() {
            this.localStyle.fontWeight = 
                this.localStyle.fontWeight === 'bold' ? 'normal' : 'bold'
            this.handleStyleChange('fontWeight')
        },
        toggleTextDecoration() {
            this.localStyle.textDecoration = 
                this.localStyle.textDecoration === 'underline' ? 'none' : 'underline'
            this.handleStyleChange('textDecoration')
        }
    }
}
</script>

<style scoped>
.text-edit-toolbar {
    position: fixed;
    background: white;
    padding: 8px;
    border-radius: 4px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    display: flex;
    gap: 8px;
    z-index: 1000;
}

.el-select {
    width: 120px;
}

.el-button {
    padding: 8px 12px;
    font-weight: bold;
}
</style>