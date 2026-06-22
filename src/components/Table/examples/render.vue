<template>
  <Table :requestFn="getData" :tableColumns="tableColumns"> </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData, tableColumnsRender } from '@/components/Table/examples/config'

export default {
  name: 'gsdTableExampleRender',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns: tableColumnsRender.call(this)
    }
  },
  methods: {
    handleCustomClick() {
      this.$message('触发自定义函数')
    }
  }
}
</script>
