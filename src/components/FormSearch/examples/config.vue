<template>
  <form-search
    :config="formConfig"
    v-model="requestParams"
    @search="handleSearch"
    @reset="handleReset"
  >
    <template v-slot:slot="{ model, slotKey }">
      <el-input v-model="model[slotKey]"></el-input>
    </template>
  </form-search>
</template>

<script>
import { formConfig } from '@/components/FormSearch/examples/config.js'
import FormSearch from '@/components/FormSearch'

export default {
  components: {
    FormSearch
  },
  data() {
    return {
      formConfig,
      requestParams: {
        name: '111'
      }
    }
  },
  methods: {
    handleSearch(data) {
      this.$message.info('打开控制台')
      console.log(`查询——当前表单数据:`, data)
    },
    handleReset(data) {
      this.$message.info('打开控制台')
      console.log(`重置——当前表单数据:`, this.requestParams)
    }
  }
}
</script>

<style></style>
