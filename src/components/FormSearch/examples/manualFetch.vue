<template>
  <div>
    <form-search
      :config="formConfig"
      v-model="requestParams"
      @search="handleSearch"
      @reset="handleReset"
    >
    <template #btn = "row">
        <el-button 
        style="height: 40px"
        size="small"
        type="primary" 
        @click="editInfo(row)"
        >编辑</el-button>
      </template>
    </form-search>
    <Table
      ref="gsd-table"
      :requestParams="requestParams"
      :requestFn="getData"
      :tableColumns="tableColumns"
      pageLayout="sizes, prev, pager, next, jumper, ->"
    >
      <template #btns = "row">
        <el-button 
        size="small"
        type="primary" 
        @click="editInfo(row)"
        >编辑</el-button>
        <el-button 
        size="small"
        type="primary" 
        @click="deleteInfo(row)"
        >删除</el-button>
      </template>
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
      type: 'headSlot',
      label: '按钮',
      key: 'btn',
    },
    {
      type: 'text',
      label: '姓名',
      key: 'name',
      area: 7
    },
    {
      type: 'select',
      label: '姓名',
      key: 'name',
      area: 7
    },
    {
      type: 'date',
      label: '姓名',
      key: 'name',
      area: 7
    },
    {
      type: 'text',
      label: '姓名',
      key: 'name',
      area: 7
    },
    {
      type: 'text',
      label: '姓名',
      key: 'name',
      area: 7
    },
    {
      type: 'buttons',
      value: ['search'],
      area: 7
    }
  ],
]

const tableColumns = [
  { label: '序号', prop: 'index',width: 100, align: 'left' },
  { label: '操作时间', prop: 'accessDate' },
  { label: '模块', prop: 'describe' },
  { label: '操作', slot: 'btns', width: 160 },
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
  },
  methods: {
    editInfo() {

    },
    deleteInfo() {

    },
    handleSearch(data) {
      this.$refs['gsd-table'].fetch()
    },
    handleReset(data) {
      this.$refs['gsd-table'].fetch()
    }
  }
}
</script>

<style></style>
