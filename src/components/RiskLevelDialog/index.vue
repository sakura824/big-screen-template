<template>
  <el-dialog
    v-if="dialogVisible"
    append-to-body
    top="8vh"
    :title="`${currentData.gradeName || '风险'}点数据`"
    :visible.sync="dialogVisible"
    width="55%"
    :close-on-click-modal="false"
  >
    <div class="dialog-content">
      <Table 
        ref="table"
        :pagePageSize="10"
        :requestParams="requestParams" 
        :tableColumns="tableColumns" 
        :requestFn="fetchData"
        :isPaginated="false"
      />
    </div>
  </el-dialog>
</template>

<script>
import Table from "@/components/Table/index.vue";
import { tableColumns } from "./config";

export default {
  name: "RiskLevelDialog",
  components: { Table },
  data() {
    return {
      requestParams: {},
      tableColumns,
      dialogVisible: false,
      currentData: {},
    };
  },
  methods: {
    fetchData() {
      return new Promise((resolve) => {
        resolve({
          code: 200,
          data: {
            records: this.currentData.detailData || [],
            total: this.currentData.detailData ? this.currentData.detailData.length : 0,
          }
        });
      });
    },
    show(data) {
      this.currentData = data || {};
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (this.$refs.table) this.$refs.table.fetch();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__footer {
  text-align: center;
}
/* 还原了浅色主题，去除了深色弹窗覆写 */
</style>
