<template>
  <el-dialog
    v-if="dialogVisible"
    id="modelSchemeDialog"
    append-to-body
    top="8vh"
    title="模型方案"
    :visible.sync="dialogVisible"
    width="55%"
    :before-close="handleClose"
    :close-on-click-modal="false"
  >
    <!-- 头部统计 -->
     <div class="header_statistics">
        <div class="header_statistics_item">
            <span class="header_statistics_item_title">区域设备开启</span>
            <span class="header_statistics_item_value">20/40</span>
        </div>

        <div class="header_statistics_item">
            <span class="header_statistics_item_title">区域处理速度</span>
            <span class="header_statistics_item_value">100单位/s</span>
        </div>

        <div class="header_statistics_item">
            <span class="header_statistics_item_title">最大处理速度</span>
            <span class="header_statistics_item_value">150单位/s</span>
        </div>
     </div>
    <Table 
    ref="table" 
    :tableColumns="tableColumns"
    :height="350"
    :requestFn="requestFn">
    </Table>
    <Echart :options="echartOptions" style="margin-top: 10px; height: 350px" />
  </el-dialog>
</template>

<script>
import Echart from '@/components/Echart/index.vue'
import Table from '@/components/Table/index.vue'
import { tableColumns, echartOptions } from "./config";
export default {
  name: "ModelSchemeDialog",
  components: {
    Echart, Table
  },
  data() {
    return {
      requestParams: {},
      tableColumns,
      echartOptions,
      dialogVisible: false,
    };
  },
  mounted() {},
  methods: {
    requestFn(data) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve({
            code: 200,
            data: [
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:02025-03-11 10:00:002025-03-11 10:00:002025-03-11 10:00:000',
                    describe: '操作模块'
                },
            ],
          });
        }, 1000);
      });
    },
    show(item) {
      this.dialogVisible = true;
    },
    handleClose() {
      this.dialogVisible = false;
    }
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__footer {
  text-align: center;
}
.operate-btn-delete {
  cursor: pointer;
  color: #0099FF;
}
.header_statistics {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  color: #000;
  font-size: 14px;
  .header_statistics_item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #f5f7fa;
    border: 1px solid #e2e8f0;
    padding: 10px 16px;
    margin-right: 20px;
    border-radius: 4px;
    .header_statistics_item_title {
      margin-right: 10px;
    }
  }
}
</style>
