<template>
  <Table :requestFn="getData" :tableColumns="tableColumns" :isPaginated="false"> </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData } from '@/components/Table/examples/config'

const tableColumns = [
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' }
]

export default {
  name: 'gsdTableExampleNoPage',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns
    }
  }
}
</script>
