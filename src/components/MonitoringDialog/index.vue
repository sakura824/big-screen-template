<template>
  <el-dialog
    id="monitoringDialog"
    append-to-body
    top="8vh"
    title="监控数据"
    :visible.sync="dialogVisible"
    width="55%"
    :before-close="handleClose"
    :close-on-click-modal="false"
  >
  <div class="monitoring_select_box">
          <!-- 单选 -->
          <div
            class="select_item"
            :class="{ select_item_active: selectItem.value === item.value }"
            v-for="item in dateSelect"
            :key="item.value"
            @click="handleSelect(item)"
          >
            {{ item.label }}
          </div>
        </div>
    <form-search v-model="requestParams" :config="formConfig" @dateChange="handleDateChange" />

    <Table ref="table" :tableColumns="tableColumns" :requestFn="requestFn" />

    <!-- <span slot="footer" class="dialog-footer">
      <el-button class="btn-primary" type="primary" @click="handleClose">取 消</el-button>
      <el-button class="btn-search" type="primary" @click="handleConfirm">确 定</el-button>
    </span> -->
  </el-dialog>
</template>

<script>
import { formConfig, tableColumns1, tableColumns2, tableColumns3, tableColumns4, tableColumns5, tableColumns6 } from "./config";
export default {
  name: "MonitoringDialog",
  data() {
    return {
      requestParams: {},
      formConfig,
      tableColumns: tableColumns1,
      tableColumns1,
      tableColumns2,
      tableColumns3,
      tableColumns4,
      tableColumns5,
      tableColumns6,
      dialogVisible: false,
      dateSelect: [
        // { label: "雨情", value: "tableColumns1" },
        // { label: "水情", value: "tableColumns2" },
        { label: "监测态势", value: "tableColumns3" },
        { label: "设备A", value: "tableColumns4" },
        { label: "设备B", value: "tableColumns5" },
        // { label: "风险区域", value: "tableColumns6" },
      ],
      selectItem: { label: "雨情", value: "tableColumns1" },
    };
  },
  mounted() {},
  methods: {
    //监测时间选择
    handleSelect(item) {
      this.selectItem = item;
      this.tableColumns = this[item.value];
      this.$refs.table.fetch();
    },
    requestFn(data) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve({
            code: 200,
            data: [
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块操作模块块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
                {
                    accessDate: '2025-03-11 10:00:00',
                    describe: '操作模块'
                },
            ],
          });
        }, 1000);
      });
    },
    handleDateChange(item, val) {
      
    },
    handleClose() {
      this.dialogVisible = false;
    },
    handleConfirm() {
      // 处理确认逻辑
      this.dialogVisible = false;
    },
    show() {
      this.dialogVisible = true;
    },
  },
};
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
</style>