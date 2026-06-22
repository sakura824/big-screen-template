<template>
  <DraggableDialog
    id="rainfallForecastDialog"
    title="降雨预报"
    v-model="dialogVisible"
    @close="handleDialogClose"
    class="rainfall-forecast-container"
  >
    <!-- 时间选择区域 -->
    <div class="time-selection-area" style="margin-bottom: 20px;">
      <div class="time-options">
        <el-radio-group v-model="selectedTimeOption" @change="handleTimeOptionChange">
          <el-radio
            v-for="option in timeOptions"
            :key="option.value"
            :label="option.value"
            :class="{ 'custom-option': option.value === 'custom' }"
          >
            {{ option.label }}
          </el-radio>
        </el-radio-group>
      </div>

      <!-- 自定义时间选择器 -->
      <div v-if="selectedTimeOption === 'custom'" class="custom-time-picker">
        自定义
        <el-date-picker
          v-model="customTimeRange"
          type="datetimerange"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
          @change="handleCustomTimeChange"
          class="custom-datetime-picker"
        />
      </div>
    </div>

    <Table ref="table"
    isScrollLoad
    :requestParams="requestParams"
    :tableColumns="tableColumns"
    :height="250"
    :requestFn="fetchData"
     >
    </Table>
  </DraggableDialog>
</template>

<script>
import DraggableDialog from "@/components/DraggableDialog/index.vue";
import Table from "@/components/Table/index.vue";
import dayjs from "dayjs";

const TIME_OPTIONS = [
  { value: 'custom', label: '自定义' },
  { value: '1h', label: '近1h', hours: 1 },
  { value: '2h', label: '近2h', hours: 2 },
  { value: '3h', label: '近3h', hours: 3 },
  { value: '6h', label: '近6h', hours: 6 },
  { value: '12h', label: '近12h', hours: 12 },
  { value: '24h', label: '近24h', hours: 24 },
  { value: '48h', label: '近48h', hours: 48 },
  { value: '72h', label: '近72h', hours: 72 }
];

export default {
  name: "RainfallForecastDialog",
  components: {
    DraggableDialog, Table
  },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectedTimeOption: '1h', // 默认选择近1h
      customTimeRange: [],
      requestParams: {},
      timeOptions: TIME_OPTIONS,
      tableColumns: [
        { label: '区域', prop: 'forecastArea', fixed: 'left' },
        { label: '降雨量(mm)', prop: 'rainfallAmount', tooltip: true }
      ]
    };
  },
  mounted() {
    // 初始化时加载默认时间范围的数据
    this.updateTimeRange();
  },

  watch: {
    dialogVisible: {
      handler(newVal) {
        if (newVal) {
          // 弹窗打开时，重置表单并加载数据
          this.resetForm();
          this.$nextTick(() => {
            this.updateTimeRange();
          });
        }
      },
      immediate: false
    }
  },
  methods: {
    fetchData(params) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockData = this.generateMockData(params);
          resolve({
            code: 200,
            data: {
              records: mockData,
              total: mockData.length,
              current: params.current || 1,
              size: params.size || 10
            }
          });
        }, 500); // 模拟网络延迟
      });
    },

    // 生成模拟数据
    generateMockData(params) {
      const data = [];
      const startTime = new Date(params.startTime || new Date());
      const endTime = new Date(params.endTime || new Date(Date.now() + 24 * 60 * 60 * 1000));

      // 生成时间段内的预报数据
      const timeDiff = endTime.getTime() - startTime.getTime();
      const intervals = Math.min(Math.ceil(timeDiff / (60 * 60 * 1000)), 20); // 最多20条数据

      for (let i = 0; i < intervals; i++) {
        const forecastTime = new Date(startTime.getTime() + i * (timeDiff / intervals));
        data.push({
          id: `forecast_${Date.now()}_${i}`,
          index: i + 1,
          forecastTime: this.formatDateTime(forecastTime),
          rainfallAmount: (Math.random() * 50).toFixed(1),
          rainfallIntensity: ['小雨', '中雨', '大雨', '暴雨'][Math.floor(Math.random() * 4)],
          rainfallProbability: Math.floor(Math.random() * 100),
          forecastArea: ['市中心', '东城区', '西城区', '南城区', '北城区'][Math.floor(Math.random() * 5)]
        });
      }

      return data;
    },
    handleTimeOptionChange(value) {
      this.selectedTimeOption = value;

      if (value !== 'custom') {
        // 非自定义选项，直接调用接口
        this.updateTimeRange();
      } else {
        // 自定义选项，清空时间范围，等待用户选择
        this.customTimeRange = [];
        this.requestParams = {};
      }
    },

    handleCustomTimeChange(val) {
      if (val && val.length === 2) {
        // 自定义时间选择完成，调用接口
        this.requestParams.startTime = val[0];
        this.requestParams.endTime = val[1];
        this.$refs.table.fetch();
      } else {
        // 时间选择不完整，清空参数
        this.requestParams = {};
      }
    },
    updateTimeRange() {
      const selectedOption = this.timeOptions.find(option => option.value === this.selectedTimeOption);

      if (!selectedOption || selectedOption.value === 'custom') {
        return;
      }

      const now = new Date();
      const startTime = new Date(now.getTime() + 1 * 60 * 60 * 1000); // 从1小时后开始
      const endTime = new Date(now.getTime() + (selectedOption.hours + 1) * 60 * 60 * 1000);

      this.requestParams.startTime = this.formatDateTime(startTime);
      this.requestParams.endTime = this.formatDateTime(endTime);

      // 立即调用接口获取数据
      this.$nextTick(() => {
        this.$refs.table && this.$refs.table.fetch();
        this.$emit('confirm', '传参');
      });
    },
    formatDateTime(date) {
      return date.toISOString().slice(0, 19).replace('T', ' ');
    },

    // 重置表单数据
    resetForm() {
      this.selectedTimeOption = '1h';
      this.customTimeRange = [];
      this.requestParams = {};
    },
    handleDialogClose() {
      this.$emit('close');
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__footer {
  text-align: center;
}

.time-selection-area {
  background-color: #F5FAFF;
  padding: 10px;
  .time-options {
    border-bottom: 1px solid #EAF5FF;
    ::v-deep .el-radio-group {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;

      .el-radio {
        margin-right: 0;
        margin-bottom: 8px;

        &.custom-option {
          width: 100%;
          margin-bottom: 15px;

          .el-radio__label {
            color: #409EFF;
            font-size: 14px;
          }

          &.is-checked {
            .el-radio__label {
              color: #409EFF;
              font-weight: bold;
            }
          }
        }

        &:not(.custom-option) {
          min-width: 80px;

          .el-radio__label {
            font-size: 13px;
          }
        }
      }
    }
  }

  .custom-time-picker {
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    gap: 10px;
    padding: 15px 0px;

    ::v-deep .el-date-editor {
      width: 100%;
    }
  }
}


</style>

<style lang="scss">
.rainfall-forecast-container {
  ::v-deep .el-picker-panel {
    position: fixed !important;
    top: 220px !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    z-index: 99999 !important;
  }
}

html body .el-picker-panel[x-placement^=bottom] {
  margin-top: 5px !important;
}

html body .el-picker-panel[x-placement^=top] {
  margin-bottom: 5px !important;
}
</style>
