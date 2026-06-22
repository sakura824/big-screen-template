<template>
  <Table :requestFn="getData" :tableColumns="tableColumns"> </Table>
</template>

<script>
import Table from '@/components/Table'
import { getData } from '@/components/Table/examples/config'

const tableColumns = [
  { label: '序号', prop: 'index',width: 100 },
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' },
  {
    label: '操作',
    prop: '',
    children: [
      {
        label: '操作时间',
        prop: 'accessDate',
        children: [
          { label: '操作模块', prop: 'describe' },
          { label: '操作模块', prop: 'describe' }
        ]
      },
      { label: '操作模块', prop: 'describe' }
    ]
  }
]

export default {
  name: 'gsdTableExampleProp',
  components: { Table },
  data() {
    return {
      getData,
      tableColumns
    }
  }
}
</script>
