<template>
  <Table :requestFn="requestFn" :tableColumns="tableColumns">
    <!--过滤器演示-->
    <template v-slot:filterTest="{ row }">
      {{ row.describe | reverse }}
    </template>
  </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData } from '@/components/Table/examples/config'

const tableColumns = [
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' },
  { label: '过滤器演示', slot: 'filterTest' }
]

export default {
  name: 'gsdTableExampleFilter',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns
    }
  },
  filters: {
    reverse: function (value) {
      if (!value) return ''
      return value.toString().split('').reverse().join('')
    }
  },
}
</script>
