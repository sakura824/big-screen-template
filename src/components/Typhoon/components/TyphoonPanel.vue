<template>
  <div class="panel-content typhoon-panel">
    <div class="typhoon-header">
      <img src="@/assets/images/typhoon_icon.png" alt="台风" class="header-icon">
      <el-select 
        v-model="currentTyphoonId" 
        placeholder="请选择台风"
        size="small"
        :popper-append-to-body="false" 
        class="typhoon-select"
      >
        <el-option 
          v-for="item in typhoonList" 
          :key="item.id" 
          :label="`${item.id} ${item.name} (${item.enname})`" 
          :value="item.id"
        />
      </el-select>
    </div>

    <!-- 预警提示信息 -->
    <div class="alert-brief alert-extreme">
      <div class="brief-title">
        <i class="el-icon-warning"></i>
        <span>台风红色预警</span>
      </div>
      <div class="brief-content">
        预计受台风影响，XX园区将有大暴雨，请启动防台防汛应急预案。
      </div>
    </div>

    <!-- 台风路径节点列表 -->
    <div class="table-container">
      <AutoRollTable
        ref="table"
        :request-fn="fetchTyphoonPoints"
        @row-click="handleRowClick"
        :columns="columns"
        :is-paginated="false"
        :content-height="450"
      >
        <!-- 自定义时间轴节点渲染 -->
        <template #timeStr="{ row }">
          <div class="timeline-cell">
            <div class="timeline-dot" :class="getTimelineStatus(row.timeStr)"></div>
            <div class="timeline-content">{{ row.timeStr }}</div>
          </div>
        </template>
      </AutoRollTable>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 台风路径面板
 * 改造说明：从原 p1.vue 改造而来，消除了大量的直接 Vuex 赋值操作。
 * 通过 MonitorService 获取 Mock 数据，并将选中的节点数据传递给全局。
 */
import AutoRollTable from "@/components/AutoRollTable/index.vue";
import { MonitorService } from "@/api/monitor";
import { mapActions } from "vuex";
import dayjs from "dayjs";

export default {
  name: "TyphoonPanel",
  components: {
    AutoRollTable
  },
  data() {
    return {
      currentTyphoonId: null,
      typhoonList: [],
      currentPathData: [],
      columns: [
        { slot: "timeStr", label: "时间", align: "center", width: '160px' },
        { prop: "pressure", label: "气压(hPa)", align: "center", width: '90px' },
        { prop: "speed", label: "风速(m/s)", align: "center" }
      ],
      currentTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
    };
  },
  watch: {
    currentTyphoonId(newId) {
      if (newId) {
        const selected = this.typhoonList.find(item => item.id === newId);
        if (selected) {
          this.currentPathData = selected.forecast || [];
          // 触发地图图层更新
          this.$store.dispatch('map/loadTyphoonMode', { 
            visible: true, 
            currentPath: this.currentPathData 
          });
          this.$refs.table && this.$refs.table.fetch();
        }
      }
    }
  },
  mounted() {
    this.initData();
  },
  methods: {
    async initData() {
      const res = await MonitorService.getTyphoonData();
      if (res.code === 200) {
        this.typhoonList = res.data;
        if (this.typhoonList.length > 0) {
          this.currentTyphoonId = this.typhoonList[0].id;
        }
      }
    },

    async fetchTyphoonPoints() {
      // 模拟表格获取数据
      return new Promise(resolve => {
        const sorted = [...this.currentPathData].sort((a, b) => dayjs(b.timeStr).valueOf() - dayjs(a.timeStr).valueOf());
        resolve({
          code: 200,
          data: { records: sorted, total: sorted.length }
        });
      });
    },

    handleRowClick(item) {
      // 通知地图聚焦到点击的台风点位
      this.$store.dispatch('map/loadTyphoonMode', { focusPoint: item });
    },

    getTimelineStatus(timeStr) {
      const now = dayjs(this.currentTime);
      const pointTime = dayjs(timeStr);
      return pointTime.isAfter(now) ? 'future' : 'past';
    }
  }
};
</script>

<style lang="scss" scoped>
.typhoon-panel {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 10px;
}

.typhoon-header {
  display: flex;
  align-items: center;
  gap: 10px;

  .header-icon {
    width: 24px;
    height: 24px;
  }
  
  .typhoon-select {
    flex: 1;
  }
}

.alert-brief {
  padding: 12px;
  border-radius: 4px;
  border-left: 4px solid var(--risk-extreme, #C70101);
  background: rgba(199, 1, 1, 0.1);
  
  .brief-title {
    color: var(--risk-extreme, #C70101);
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .brief-content {
    color: var(--text-color-primary, #fff);
    font-size: 13px;
    line-height: 1.5;
  }
}

.table-container {
  flex: 1;
  position: relative;
  
  // 伪元素绘制时间线轴
  &::before {
    content: '';
    position: absolute;
    left: 24px;
    top: 50px;
    bottom: 20px;
    width: 1px;
    background: repeating-linear-gradient(
      to bottom,
      var(--primary-blue, #0099FF) 0px,
      var(--primary-blue, #0099FF) 6px,
      transparent 6px,
      transparent 12px
    );
    z-index: 1;
    pointer-events: none;
  }
}

.timeline-cell {
  position: relative;
  display: flex;
  align-items: center;
  padding: 8px 0;
  
  .timeline-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-left: 10px;
    border: 1px solid #FFFFFF;
    flex-shrink: 0;
    z-index: 2;
    
    &.past { background: rgba(0, 153, 255, 0.5); }
    &.future { background: var(--primary-blue, #0099FF); }
  }
  
  .timeline-content {
    padding-left: 15px;
    font-size: 13px;
  }
}
</style>

