<template>
  <div id="dashboard-container" class="dashboard-container">
    <!-- 1. 全局头部 -->
    <Header />

    <!-- 2. 地图引擎核心层 -->
    <LeafletMap 
      id="leafletMap"
      ref="leafletMap" 
      :mapLayer="mapLayer"
      :activeLayer="activeLayer"
      @map-loaded="onMapLoaded" 
      @marker-click="onMarkerClick"
    />

    <!-- 地图蒙版：面板打开时压暗地图 -->
    <div 
      class="map-mask" 
      :style="{ display: isPanelsVisible ? 'block' : 'none' }"
    ></div>

    <!-- 3. 业务路由导航 -->
    <PathBox @pathChange="onPathChange" />

    <!-- 4. 左侧地图控制工具栏 -->
    <div 
      class="control-box-left" 
      :style="{ left: isPanelsVisible ? '650px' : '40px' }"
    >
      <div class="tool-group">
        <img 
          src="@/assets/images/launched.png" 
          class="tool-btn" 
          @click="togglePanels"
          title="展开/收起面板"
        >
        
        <div v-for="btn in quickTools" :key="btn.id" class="tool-wrapper">
          <img 
            :src="require(`@/assets/images/${btn.active ? btn.icon + '_active' : btn.icon}.png`)"
            :title="btn.name"
            class="tool-btn"
            @click="handleQuickToolClick(btn)"
          >
          <div v-if="btn.active" class="tool-tooltip">{{ btn.name }}</div>
        </div>
      </div>
    </div>

    <!-- 5. 右侧地图控制工具栏 -->
    <div class="control-box-right">
      <div class="tool-group">
        <img src="@/assets/images/enlarge.png" title="放大" class="tool-btn" @click="$refs.leafletMap.enlarge()">
        <img src="@/assets/images/shrink.png" title="缩小" class="tool-btn" @click="$refs.leafletMap.shrink()">
      </div>
      <MapLayerSwitch @change="handleBaseMapChange" />
    </div>

    <!-- 6. 图层与图例控制 -->
    <div 
      class="legend-container" 
      :style="{ 
        bottom: currentMode === 'REHEARSAL' ? '460px' : '180px',
        left: isPanelsVisible ? '650px' : '40px' 
      }"
    >
      <Legend ref="legend" :legends="legendData" @change="handleLegendChange" />
    </div>

    <!-- 7. 动态路由视图层 (面板承载) -->
    <div class="view-content">
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </div>

    <!-- 8. 全局专题模块 (如台风) -->
    <TyphoonModule />

    <!-- 9. 全局弹窗层 -->
    <PointDialog ref="pointDialog" :point-data="pointDialogData" />
    <HistoryReviewDialog 
      :dialogVisible="isHistoryReviewOpen" 
      @close="isHistoryReviewOpen = false"
      @confirm="onHistoryReviewConfirm" 
    />
  </div>
</template>

<script>
/**
 * [配置] 大屏核心框架容器
 * 改造说明：
 * 1. 彻底清理了针对特定业务（如内涝、台风）的硬编码 switch/case 逻辑。
 * 2. 引入了基于 Vuex 的状态机（currentMode），统一协调路由切换与图层展示。
 * 3. 规范了与 LeafletMap 组件的交互，通过状态下发驱动渲染。
 */
import Header from '@/components/Header.vue';
import LeafletMap from '@/components/map/leaflet.vue';
import PathBox from '@/components/PathBox/index.vue';
import MapLayerSwitch from '@/components/MapLayerSwitch/index.vue';
import Legend from "@/components/Legend/index.vue";
import PointDialog from '@/components/PointDialog/index.vue';
import HistoryReviewDialog from "@/components/HistoryReviewDialog/index.vue";
import TyphoonModule from "@/components/Typhoon/index.vue";
import { mapGetters, mapActions } from 'vuex';
import { BUSINESS_MODES } from '@/store/modules/common';
import { getRegistryList } from '@/core/mapRegistry';
export default {
  name: 'Dashboard',
  components: {
    Header,
    LeafletMap,
    PathBox,
    MapLayerSwitch,
    Legend,
    PointDialog,
    HistoryReviewDialog,
    TyphoonModule
  },
  data() {
    return {
      mapLayer: 'img',
      activeLayer: null,
      pointDialogData: {},
      isHistoryReviewOpen: false,
      // 给 Legend 注入的基础配置
      legendData: getRegistryList(),

      // 快捷工具栏配置
      quickTools: [
        { id: 'history', icon: 'lishijilu', name: '历史记录', active: false, mode: BUSINESS_MODES.REHEARSAL },
        { id: 'waterlogging', icon: 'neilao', name: '风险分析', active: false, mode: BUSINESS_MODES.REALTIME },
        { id: 'typhoon', icon: 'taifeng', name: '特殊模式', active: false, mode: BUSINESS_MODES.TYPHOON }
      ]
    };
  },
  computed: {
    ...mapGetters('common', ['isPanelsVisible', 'currentMode'])
  },
  watch: {
    // 监听模式切换，清理冲突工具状态
    currentMode(newMode) {
      this.quickTools.forEach(tool => {
        if (tool.mode !== newMode) {
          tool.active = false;
        }
      });
      // 模式切换时重置图例
      if (this.$refs.legend) {
        this.$refs.legend.resetLegend();
      }
    }
  },
  methods: {
    ...mapActions('common', ['setPanelsVisible', 'switchBusinessMode']),
    ...mapActions('map', ['toggleMapLayer']),

    onMapLoaded() {
      console.log('[Dashboard] 地图引擎初始化完成');
    },

    togglePanels() {
      this.setPanelsVisible(!this.isPanelsVisible);
    },

    /**
     * 路由切换钩子，由 PathBox 触发
     */
    onPathChange(path) {
      this.setPanelsVisible(true);
      // 根据路由重置模式为实时
      this.switchBusinessMode(BUSINESS_MODES.REALTIME);
      this.isHistoryReviewOpen = false;
    },

    handleBaseMapChange(layerConfig) {
      this.mapLayer = layerConfig.value;
    },

    handleBusinessLayerChange(layerConfig) {
      this.activeLayer = layerConfig;
    },

    handleLegendChange(item) {
      this.$store.dispatch('map/toggleLegendLayer', { id: item.id, checked: item.checked });
    },

    handleQuickToolClick(tool) {
      // 互斥逻辑处理
      this.quickTools.forEach(t => {
        if (t.id !== tool.id) t.active = false;
      });
      
      tool.active = !tool.active;
      
      // 状态分发
      if (tool.id === 'history') {
        this.isHistoryReviewOpen = tool.active;
      } else if (tool.id === 'typhoon') {
        this.switchBusinessMode(tool.active ? BUSINESS_MODES.TYPHOON : BUSINESS_MODES.REALTIME);
        this.$store.dispatch('map/loadTyphoonMode', tool.active);
      } else if (tool.id === 'waterlogging') {
      }
    },

    onMarkerClick(point) {
      this.pointDialogData = { point };
      this.$nextTick(() => {
        this.$refs.pointDialog.show();
      });
    },

    onHistoryReviewConfirm(historyData) {
      this.switchBusinessMode(BUSINESS_MODES.REHEARSAL);
      this.isHistoryReviewOpen = false;
      // 注入回放数据
      console.log('开始历史回溯:', historyData);
    }
  }
};
</script>

<style lang="scss" scoped>
.dashboard-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.view-content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 2;
}

.map-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  background: linear-gradient(to right, var(--bg-color-main) 20%, rgba(255, 255, 255, 0) 30%);
  pointer-events: none;
  opacity: 0.9;
  transition: opacity var(--transition-speed-base);
}

.control-box-left, .legend-container {
  position: fixed;
  z-index: 100;
  pointer-events: auto;
  transition: left var(--transition-speed-base) var(--ease-in-out-cubic);
}

.control-box-left {
  top: 80px;
}

.control-box-right {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 100;
  pointer-events: auto;
}

.tool-group {
  display: flex;
  flex-direction: column;
  gap: 10px;

  .tool-wrapper {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .tool-btn {
    width: 40px;
    height: 40px;
    cursor: pointer;
    transition: transform var(--transition-speed-fast);
    
    &:hover {
      transform: scale(1.1);
    }
  }

  .tool-tooltip {
    background: var(--bg-color-main);
    color: var(--text-color-primary);
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 14px;
    white-space: nowrap;
  }
}

// 动画
.fade-enter-active, .fade-leave-active {
  transition: opacity var(--transition-speed-base);
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>

