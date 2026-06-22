<template>
  <div class="monitor-view">
    <PanelLayout v-if="currentLocation">
      <template slot="panel-0">
        <!-- 核心业务走马灯：按区域或功能维度切换 -->
        <el-carousel :autoplay="false" indicator-position="outside" height="100%" class="custom-carousel">
          <el-carousel-item v-for="group in panelGroups" :key="group.id" class="carousel-flex-item">
            <PanelBox
              v-for="panel in group.panels"
              :key="panel.title"
              :title="panel.title"
              :style="{ flex: panel.flex || 1 }"
            >
              <template #header-box>
                <!-- 通用查询占位 -->
                <div v-if="panel.hasSearch" class="search-placeholder">
                  <el-input 
                    v-model="searchQuery" 
                    placeholder="请输入关键词..." 
                    size="small"
                  />
                </div>
              </template>
              
              <!-- 动态业务组件渲染 -->
              <component 
                :is="panel.component" 
                :ref="`panel-${panel.component}`"
                :search-value="searchQuery"
                :height="panel.contentHeight"
              />
            </PanelBox>
          </el-carousel-item>
        </el-carousel>
      </template>

      <!-- 底部时间轴控制区 -->
      <template #center>
        <MergeSlider
          v-if="timeSeries.length"
          v-model="activeStep"
          :time-list="timeSeries"
          @change="onStepChange"
        />
      </template>
    </PanelLayout>
  </div>
</template>

<script>
/**
 * [配置] 模拟数据更新频率
 */
const UPDATE_INTERVAL = 5000;

import PanelLayout from "@/components/PanelLayout.vue";
import PanelBox from "@/components/PanelBox.vue";
import MergeSlider from "@/components/MergeSlider/index.vue";
import { MonitorService } from "@/api/monitor";
import { mapActions, mapGetters } from "vuex";

// 显式导入业务组件，避免 require.context 引起的动态渲染失败
import InfrastructurePanel from "./components/InfrastructurePanel.vue";
import WaterloggingStatusPanel from "./components/StatusMonitorPanel.vue";
import KeyDataPanel from "./components/KeyDataPanel.vue";
import WorkStatusPanel from "./components/WorkStatusPanel.vue";

export default {
  name: "RealTimeMonitor",
  components: {
    PanelLayout,
    PanelBox,
    MergeSlider,
    InfrastructurePanel,
    DrainagePipelinePanel: InfrastructurePanel,  // 兼容旧名称
    WaterloggingStatusPanel,
    StatusMonitorPanel: WaterloggingStatusPanel,  // 新名称
    KeyDataPanel,
    KeyWaterLevelPanel: KeyDataPanel,  // 兼容旧名称
    WorkStatusPanel,
  },
  data() {
    return {
      searchQuery: "",
      activeStep: 0,
      timeSeries: [],
      timer: null,
      currentLocation: "XX园区",
      // [配置] 语义化面板配置映射关系
      panelGroups: [
        {
          id: "group-1",
          panels: [
            { title: "区域分布概况", component: "DrainagePipelinePanel", height: 390 },
            { title: "实时监测态势", component: "WaterloggingStatusPanel", height: 607, hasSearch: true }
          ]
        },
        {
          id: "group-2",
          panels: [
            { title: "重点数据监测", component: "KeyDataPanel", height: 330 },
            { title: "设施运行状态", component: "WorkStatusPanel", height: 330 },
          ]
        }
      ]
    };
  },
  computed: {
    ...mapGetters("map", ["currentStep"])
  },
  mounted() {
    this.initData();
    this.startMockPush();
  },
  beforeDestroy() {
    this.stopMockPush();
    this.resetMapState();
  },
  methods: {
    ...mapActions("map", ["updateGlobalStep", "resetMapState"]),
    
    async initData() {
      const res = await MonitorService.getTimeSeriesData();
      if (res.code === 200) {
        this.timeSeries = res.data.datas;
        // 初始同步
        if (this.timeSeries.length) {
          this.onStepChange(this.timeSeries[0]);
        }
      }
    },

    /**
     * 模拟 WebSocket 实时推送逻辑
     */
    startMockPush() {
      this.timer = setInterval(async () => {
        console.log('[MOCK] 收到实时推送数据');
        const res = await MonitorService.getWaterloggingPoints(this.searchQuery);
        this.broadcastData(res.data);
      }, UPDATE_INTERVAL);
    },

    stopMockPush() {
      if (this.timer) clearInterval(this.timer);
    },

    /**
     * 响应时间轴切换，驱动全局状态
     */
    onStepChange(stepData) {
      const index = this.timeSeries.findIndex(item => item.timeSlice === stepData.timeSlice);
      this.updateGlobalStep({ index, time: stepData.timeSlice });
      
      // 向所有子面板下发增量更新
      this.broadcastData(stepData);
    },

    /**
     * 数据广播：统一调度子组件更新逻辑
     */
    broadcastData(data) {
      this.panelGroups.forEach(group => {
        group.panels.forEach(p => {
          const ref = this.$refs[`panel-${p.component}`];
          if (ref) {
            // 处理 el-carousel 复制导致的数组引用
            const target = Array.isArray(ref) ? ref[0] : ref;
            if (target && typeof target.updateData === 'function') {
              target.updateData(data);
            }
          }
        });
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.el-carousel {
    height: -webkit-fill-available;
}
::v-deep .el-carousel__button {
    background-color: #0D92FF;
    width: 15px;
    // height: 7px;
    // border-radius: 10px;
}
::v-deep .el-carousel__indicators--outside {
    position: fixed;
    left: 20px;
    bottom: 10px;
}
.monitor-view {
  width: 100%;
  height: 100%;
}
.search-placeholder {
  width: 200px;
  display: flex;
  gap: 10px;
}
.custom-carousel {
  display: flex;
  flex-direction: column;
  
  ::v-deep .el-carousel__container {
    flex: 1;
    min-height: 0;
  }
}
.carousel-flex-item {
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100%;
}
</style>

