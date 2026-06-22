<template>
  <div class="history-event-panel">
    <div class="table-container">
      <el-table
        :data="filteredEvents"
        :height="280"
        highlight-current-row
        @row-click="handleRowClick"
        @current-change="handleCurrentChange"
        style="width: 100%"
      >
        <el-table-column type="index" label="#" width="40" align="center" />
        <el-table-column prop="name" label="事件名称" show-overflow-tooltip />
        <el-table-column prop="startTime" label="时间" width="100" align="center">
          <template slot-scope="{ row }">
            {{ row.startTime.slice(0, 10) }}
          </template>
        </el-table-column>
        <el-table-column prop="rainDuration" label="时长" width="60" align="center">
          <template slot-scope="{ row }">
            {{ row.rainDuration }}h
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80" align="center">
          <template slot-scope="{ row }">
            <el-button
              type="primary"
              size="mini"
              @click.stop="handleLoadEvent(row)"
              :loading="loadingEventId === row.id"
            >
              载入
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 当前载入事件信息 -->
    <div v-if="currentLoadedEvent" class="loaded-event-info">
      <div class="info-title">{{ listTitle }}</div>
      <div class="info-content">
        <div class="info-row">
          <span class="label">名称:</span>
          <span class="value">{{ currentLoadedEvent.name }}</span>
        </div>
        <div class="info-row">
          <span class="label">降雨时长:</span>
          <span class="value">{{ currentLoadedEvent.rainDuration }} 小时</span>
        </div>
        <div class="info-row">
          <span class="label">总降雨量:</span>
          <span class="value">{{ currentLoadedEvent.totalRainfall }} mm</span>
        </div>
        <div class="info-row">
          <span class="label">最大水深:</span>
          <span class="value">{{ currentLoadedEvent.maxWaterDepth }} cm</span>
        </div>
        <div class="info-row">
          <span class="label">影响区域:</span>
          <span class="value">{{ currentLoadedEvent.affectedAreas }}</span>
        </div>
      </div>
    </div>
    <div v-else class="loaded-event-info placeholder">
      <div class="placeholder-text">请选择{{ listTitle }}并点击"载入"按钮</div>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 历史回溯 - 历史事件控制面板
 * 改造说明:替代原 p1.vue,负责拉取历史事件清单并触发回溯加载流。
 */
import { MonitorService } from '@/api/monitor';

export default {
  name: "HistoryEventPanel",
  props: {
    radioValue: Number,
    searchValue: String,
    contentHeight: Number
  },
  data() {
    return {
      eventList: [],
      currentRow: null,
      loadingEventId: null,
      currentLoadedEvent: null
    };
  },
  computed: {
    filteredEvents() {
      if (!this.searchValue) return this.eventList;
      return this.eventList.filter(event =>
        event.name.includes(this.searchValue)
      );
    },
    listTitle() {
      return this.radioValue === 1 ? '历史事件' : '设计参数';
    }
  },
  watch: {
    radioValue: {
      handler(newVal) {
        this.fetchEvents();
        // 切换类型时清空当前载入的事件
        this.currentLoadedEvent = null;
      },
      immediate: false
    }
  },
  mounted() {
    this.fetchEvents();
  },
  methods: {
    async fetchEvents() {
      try {
        // 根据 radioValue 决定调用哪个 API
        const res = this.radioValue === 1
          ? await MonitorService.getHistoryEvents()
          : await MonitorService.getDesignParameters();

        if (res.code === 200) {
          this.eventList = res.data;
        }
      } catch (error) {
        console.error('获取事件列表失败:', error);
        this.$message.error('获取事件列表失败');
      }
    },
    handleRowClick(row) {
      this.currentRow = row;
    },
    handleCurrentChange(row) {
      this.currentRow = row;
    },
    async handleLoadEvent(row) {
      this.loadingEventId = row.id;
      try {
        const res = await MonitorService.getHistoryTimeSeries(row.id);
        if (res.code === 200) {
          this.$message.success(`已载入事件: ${row.name}`);
          this.currentLoadedEvent = row;

          // 触发父组件的数据加载
          this.$emit('getCurentHistoryData', {
            eventInfo: row,
            silderData: res.data.datas,
            startTimeData: res.data.datas
          });
        }
      } catch (error) {
        console.error('加载历史数据失败:', error);
        this.$message.error('加载历史数据失败');
      } finally {
        this.loadingEventId = null;
      }
    },
    updateData(data) {
      // 同步处理
    }
  }
};
</script>

<style lang="scss" scoped>
.history-event-panel {
  padding: 10px;
  color: #333;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 15px;

  .table-container {
    flex-shrink: 0;
  }

  ::v-deep .el-table {
    background-color: #fff;
    color: #333;
    font-size: 13px;

    &::before {
      display: none;
    }

    th, td {
      background-color: #fff;
      border-color: #EBEEF5;
      padding: 8px 0;
    }

    th {
      color: #333;
      font-weight: 600;
      background-color: #F5F7FA;
    }

    tr {
      &:hover > td {
        background-color: #F5F7FA !important;
      }

      &.current-row > td {
        background-color: #ECF5FF !important;
      }
    }
  }

  .loaded-event-info {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    &.placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);

      .placeholder-text {
        color: #909399;
        font-size: 14px;
      }
    }

    .info-title {
      font-size: 16px;
      font-weight: 600;
      color: #fff;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid rgba(255, 255, 255, 0.3);
    }

    .info-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .info-row {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #fff;

      .label {
        flex-shrink: 0;
        width: 80px;
        font-weight: 500;
        opacity: 0.9;
      }

      .value {
        flex: 1;
        font-weight: 600;
        color: #fff;
      }
    }
  }
}
</style>
