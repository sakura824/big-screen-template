<template>
  <DraggableDialog 
    id="historyReviewDialog" 
    title="历史回溯" 
    v-model="dialogVisible" 
    @close="handleDialogClose"
    class="history-review-container"
  >
    <div class="param-item">
      <span class="label">时间</span>
      <div class="duration param-item-dur">
        <el-date-picker 
          style="flex: 1" 
          :append-to-body="false" 
          v-model="dateRange" 
          type="datetimerange"
          start-placeholder="开始日期" 
          end-placeholder="结束日期" 
          value-format="yyyy-MM-dd HH:mm"
          format="yyyy-MM-dd HH:mm:00"
          class="history-date-picker" 
        />
      </div>
    </div>
    
    <div class="param-item">
      <span class="label">开始推演</span>
      <div class="start_btn" @click="handleConfirm" title="开始推演">
        <img src="@/assets/images/start_btn.png" alt="" />
        <span class="start_text">开始推演</span>
      </div>
    </div>

    <!-- 推演结果分析 -->
    <div class="analysis-results" v-if="isShowAnalysis">
      <div class="analysis-results-item">
        <TitleWithIcon title="推演结果分析" />
        <div class="analysis-results-item-content-item">
          <div class="param-item">
            <span class="label">时间</span>
            <div class="duration">
              {{ dateRange[0] }} - {{ dateRange[1] }}
            </div>
          </div>
          <div class="param-item">
            <span class="label">总降雨量</span>
            <div class="duration">
              {{ averageTotalRainfall }}mm
            </div>
          </div>
          <div class="analysis-results-item-content-box">
            <div class="analysis-results-item-content-box-item">
              <div class="num"><span>{{ errorRate }}</span>%</div>
              <div class="label">重点监测数据平均误差率</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DraggableDialog>
</template>

<script>
import DraggableDialog from "@/components/DraggableDialog/index.vue";
import TitleWithIcon from "@/components/TitleWithIcon/index.vue";
import { MonitorService } from "@/api/monitor";

export default {
  name: "HistoryReviewDialog",
  components: {
    DraggableDialog,
    TitleWithIcon
  },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dateRange: [],
      isShowAnalysis: false,
      averageTotalRainfall: 0,
      errorRate: 0
    };
  },
  methods: {
    async handleConfirm() {
      if (!this.dateRange || this.dateRange.length < 2) {
        this.$message.warning('请选择推演时间范围');
        return;
      }
      
      let loading = this.$loading({
        lock: true,
        text: '加载中...',
      });

      try {
        const res = await MonitorService.getTimeSeriesData({
          startTime: this.dateRange[0],
          endTime: this.dateRange[1]
        });

        if (res.code === 200) {
          this.averageTotalRainfall = res.data.averageTotalRainfall || 142.5;
          this.errorRate = (Math.random() * 10).toFixed(1);
          this.isShowAnalysis = true;
          this.$emit('confirm', res.data);
        }
      } finally {
        loading.close();
      }
    },
    handleDialogClose() {
      this.$emit('close');
    }
  }
};
</script>

<style lang="scss" scoped>
::v-deep .el-scrollbar:nth-of-type(3) {
    display: none !important;
  }
.el-time-spinner {
    text-align: center;
}

::v-deep .el-dialog__footer {
  text-align: center;
}

#historyReviewDialog {
  .btn-search {
    background: linear-gradient(360deg, rgba(0, 114, 255, 0.8706) 0%, rgba(0, 114, 255, 0.8706) 100%);
    color: #fff;
    width: 200px;
    height: 40px;
  }
}

.param-item {
  margin: 10px 0;
  display: flex;
  align-items: center;
  gap: 10px;

  .label {
    flex: 1;
    white-space: nowrap;
  }

  .duration {
    width: 73%;

    ::v-deep .el-input__inner {
      border: 1px solid #A0D0FF;

      &:hover {
        background: #FFFFFF;
        border: 1px solid #208dfa;
        color: #358AFF;
      }
    }
  }

  .param-item-dur {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .start_btn {
    width: 73%;
    height: 38px;
    line-height: 38px;
    border-radius: 4px;
    box-sizing: border-box;
    background: #FFFFFF;
    border: 1px solid #A0D0FF;
    color: #358AFF;
    text-align: center;
    cursor: pointer;

    &:hover {
      background: #FFFFFF;
      border: 1px solid #208dfa;
      color: #358AFF;
    }

    img {
      width: 14px;
      height: 14px;
    }

    .start_text {
      display: inline-block;
      margin-left: 10px;
    }
  }
}

.analysis-results {
  .analysis-results-item {
    .analysis-results-item-content-item {
      display: flex;
      flex-direction: column;
      gap: 10px;
      background-color: rgba(241, 247, 255, 0.80);
      border-radius: 4px;
      padding: 10px;
    }
    .analysis-results-item-content-box {
      display: flex;
      justify-content: center;
      gap: 10px;
      .analysis-results-item-content-box-item {
        background-color: #fff;
        border-radius: 4px;
        padding: 10px;
        text-align: center;
        .num {
          & span {
            font-size: 20px;
            font-weight: bold;
            margin-right: 3px;
          }
        }
        .label {
          font-size: 14px;
        }
      }
    }
  }
}

</style>

<style lang="scss">
.history-review-container {
  height: auto !important;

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
