<template>
  <div>
    <form-search :config="formConfig" v-model="requestParams" :table-ref="'gsd-table'">
      <template #btns>
        <el-button type="primary" size="small" style="margin-left: 10px">新增按钮</el-button>
      </template>
    </form-search>
    <Table
      ref="gsd-table"
      :requestParams="requestParams"
      :requestFn="getData"
      :tableColumns="tableColumns"
    >
    </Table>
  </div>
</template>

<script>
import FormSearch from '@/components/FormSearch'
import Table from '@/components/Table'
import { getData } from '@/components/FormSearch/examples/config.js'

const formConfig = [
  [
    {
      type: 'text',
      label: '姓名',
      key: 'name'
    },
    {
      type: 'buttons',
      value: ['search', 'reset', 'flex'],
      key: 'btns'
    }
  ]
]

const tableColumns = [
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' }
]

export default {
  components: {
    FormSearch,
    Table
  },
  data() {
    return {
      formConfig,
      requestParams: {
        name: '111'
      },
      tableColumns,
      getData
    }
  }
}
</script>

<style></style>
