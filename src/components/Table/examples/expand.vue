<template>
  <Table :requestFn="getData" :tableColumns="tableColumns">
    <template v-slot:expandTest="{ row }">
      <Table :requestFn="getData" :tableColumns="tableColumns">
        <template v-slot:expandTest="{ row }">可以递归</template>
      </Table>
    </template>
  </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData } from '@/components/Table/examples/config'

const tableColumns = [
  { type: 'expand', slot: 'expandTest' },
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' }
]

export default {
  name: 'gsdTableExampleExpand',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns
    }
  }
}
</script>
