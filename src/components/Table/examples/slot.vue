<template>
  <Table :requestFn="getData" :tableColumns="tableColumns">
    <template v-slot:slotTest="{ row }">
      <div>
        <el-button @click="handleCustomClick">自定义</el-button>
      </div>
    </template>
  </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData } from '@/components/Table/examples/config'

const tableColumns = [
  { label: '操作时间', prop: 'accessDate' },
  { label: 'slot演示', slot: 'slotTest' }
]

export default {
  name: 'gsdTableExampleSlot',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns
    }
  },
  methods: {
    handleCustomClick() {
      this.$message('触发自定义函数')
    }
  }
}
</script>
