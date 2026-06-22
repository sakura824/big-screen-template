<template>
  <div class="business-panel">
    <StatisticsBox :statistics="workStats" />

    <div class="chart-section">
      <Echart :options="chartOptions" ref="statusChart" />
    </div>

    <div class="table-section">
      <AutoRollTable
        :columns="columns"
        :request-fn="fetchData"
      />
    </div>
  </div>
</template>

<script>
import StatisticsBox from "@/components/StatisticsBox/index.vue";
import AutoRollTable from "@/components/AutoRollTable/index.vue";
import Echart from "@/components/Echart/index.vue";

export default {
  name: "WorkStatusPanel",
  components: {
    StatisticsBox,
    AutoRollTable,
    Echart
  },
  props: {
    height: Number
  },
  data() {
    return {
      workStats: [
        { label: "运行设备", value: 120, unit: "台", color: "#11FEFF" },
        { label: "停机设备", value: 5, unit: "台", color: "#FF9F0A" }
      ],
      chartOptions: {},
      columns: [
        { label: "设备名称", prop: "name", width: "120px" },
        { label: "状态", prop: "status", width: "80px" },
        { label: "更新时间", prop: "time" }
      ],
      currentData: null,
      tableDataMock: []
    };
  },
  methods: {
    updateData(data) {
      this.currentData = data;
      this.refreshUI();
    },

    refreshUI() {
      // 模拟统计更新
      this.workStats[0].value = Math.floor(Math.random() * 20 + 100);
      this.workStats[1].value = Math.floor(Math.random() * 5);

      this.tableDataMock = [
        { name: "1号设备", status: "运行中", time: this.currentData?.timeSlice || "10:00:00" },
        { name: "2号设备", status: "已关闭", time: this.currentData?.timeSlice || "10:00:00" },
        { name: "3号传感器", status: "离线", time: this.currentData?.timeSlice || "10:00:00" }
      ];

      if (this.$refs.table) {
        this.$refs.table.fetch();
      }

      this.chartOptions = {
        tooltip: { trigger: 'item' },
        series: [
          {
            name: '设备状态',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 4,
              borderColor: '#071533',
              borderWidth: 2
            },
            label: { show: false, position: 'center' },
            labelLine: { show: false },
            data: [
              { value: this.workStats[0].value, name: '运行', itemStyle: { color: '#11FEFF' } },
              { value: this.workStats[1].value, name: '停机', itemStyle: { color: '#FF9F0A' } }
            ]
          }
        ]
      };
    },

    async fetchData() {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            code: 200,
            data: {
              records: this.tableDataMock,
              total: this.tableDataMock.length
            }
          });
        }, 300);
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.business-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
}
.chart-section {
  width: 100%;
  flex: 1;
  min-height: 0;
}
.table-section {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
</style>

