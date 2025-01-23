<template>
  <el-dialog
    :modelValue="visible"
    @update:modelValue="$emit('update:visible', $event)"
    title="编辑表格"
    width="800px"
    :before-close="handleClose"
  >
    <div class="table-editor">
      <!-- 表格配置 -->
      <div class="table-config">
        <el-button-group>
          <el-button @click="addRow">添加行</el-button>
          <el-button @click="addColumn">添加列</el-button>
          <el-button @click="deleteRow" :disabled="!selectedCell.row">删除行</el-button>
          <el-button @click="deleteColumn" :disabled="!selectedCell.col">删除列</el-button>
        </el-button-group>
      </div>

      <!-- 表格预览和编辑 -->
      <div class="table-preview">
        <table class="editable-table">
          <thead>
            <tr>
              <th v-for="(col, index) in tableData.columns" 
                  :key="index"
                  @click="selectColumn(index)"
                  :class="{ selected: selectedCell.col === index }">
                <el-input v-model="col.title" size="small" @change="updateTable" />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, rowIndex) in tableData.data" 
                :key="rowIndex">
              <td v-for="(col, colIndex) in tableData.columns" 
                  :key="colIndex"
                  @click="selectCell(rowIndex, colIndex)"
                  :class="{ selected: selectedCell.row === rowIndex && selectedCell.col === colIndex }">
                <el-input v-model="row[col.key]" size="small" @change="updateTable" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确认</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
export default {
  name: 'TableEditor',
  props: {
    visible: Boolean,
    initialData: {
      type: Object,
      default: () => ({
        columns: [],
        data: []
      })
    }
  },
  emits: ['update:visible', 'update:value', 'confirm'],
  data() {
    return {
      tableData: {
        columns: [],
        data: []
      },
      selectedCell: {
        row: null,
        col: null
      }
    }
  },
  watch: {
    initialData: {
      handler(val) {
        this.tableData = JSON.parse(JSON.stringify(val))
      },
      immediate: true
    }
  },
  methods: {
    addRow() {
      const newRow = {}
      this.tableData.columns.forEach(col => {
        newRow[col.key] = ''
      })
      this.tableData.data.push(newRow)
      this.updateTable()
    },
    addColumn() {
      const columnIndex = this.tableData.columns.length + 1
      const key = `col${columnIndex}`
      this.tableData.columns.push({
        title: `列${columnIndex}`,
        key,
        width: 100
      })
      this.tableData.data.forEach(row => {
        row[key] = ''
      })
      this.updateTable()
    },
    deleteRow() {
      if (this.selectedCell.row !== null) {
        this.tableData.data.splice(this.selectedCell.row, 1)
        this.selectedCell.row = null
        this.updateTable()
      }
    },
    deleteColumn() {
      if (this.selectedCell.col !== null) {
        const key = this.tableData.columns[this.selectedCell.col].key
        this.tableData.columns.splice(this.selectedCell.col, 1)
        this.tableData.data.forEach(row => {
          delete row[key]
        })
        this.selectedCell.col = null
        this.updateTable()
      }
    },
    selectCell(row, col) {
      this.selectedCell = { row, col }
    },
    selectColumn(col) {
      this.selectedCell = { row: null, col }
    },
    updateTable() {
      this.generateTableHtml()
    },
    generateTableHtml() {
      const html = `
        <table style="width:100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr>
              ${this.tableData.columns.map(col => 
                `<th style="border: 1px solid #333; padding: 4px; background-color: #f5f5f5;">${col.title}</th>`
              ).join('')}
            </tr>
          </thead>
          <tbody>
            ${this.tableData.data.map(row => 
              `<tr>${this.tableData.columns.map(col => 
                `<td style="border: 1px solid #333; padding: 4px;">${row[col.key]}</td>`
              ).join('')}</tr>`
            ).join('')}
          </tbody>
        </table>
      `
      this.$emit('update:value', html)
    },
    handleClose() {
      this.$emit('update:visible', false)
    },
    handleConfirm() {
      this.$emit('confirm', {
        html: this.generateTableHtml(),
        config: this.tableData
      })
      this.handleClose()
    }
  }
}
</script>

<style scoped>
.table-editor {
  padding: 20px;
}

.table-config {
  margin-bottom: 20px;
}

.editable-table {
  width: 100%;
  border-collapse: collapse;
}

.editable-table th,
.editable-table td {
  border: 1px solid #dcdfe6;
  padding: 4px;
}

.editable-table th {
  background-color: #f5f7fa;
}

.editable-table .selected {
  background-color: #ecf5ff;
}

.el-input {
  width: 100%;
}
</style> 