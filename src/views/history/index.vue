<template>
  <div class="history-view">
    <PanelLayout>
      <template #top-left>
        <el-carousel :autoplay="false" :interval="5000" indicator-position="outside" height="100%">
          <el-carousel-item v-for="item in paths" :key="item.path">
            <PanelBox
              v-for="panel in item.panels"
              :key="panel.title"
              :changeBg="panel.changeBg"
              :title="panel.title"
              :style="{height: panel.height + 'px'}"
            >
              <template #header-box>
                <div class="select-h-26" v-if="item.path === '1' && panel.title.includes('监测')">
                  <div class="input-waterlogging">
                    <el-select v-model="regionValue" filterable clearable style="width: 100%">
                      <el-option 
                        v-for="region in regionList" 
                        :key="region.code"
                        :label="region.name"
                        :value="region.code">
                      </el-option>
                    </el-select>
                    <el-input 
                      v-model="searchKeyword" 
                      placeholder="请输入名称"
                      clearable
                    ></el-input>
                  </div>
                </div>

                <div class="select-h-26" v-if="item.path === '1' && panel.title.includes('历史事件')">
                  <div class="header-radio">
                    <el-radio-group v-model="radioValue">
                      <el-radio-button :label="1">历史事件</el-radio-button>
                      <el-radio-button :label="2">设计参数</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
              </template>
              
              <component 
                :is="panel.component" 
                :ref="`component-${panel.component}`"
                :searchValue="searchKeyword"
                :contentHeight="panel.contentHeight"
                :regionValue="regionValue"
                @refresh="handleRefresh"
                :radioValue="radioValue" 
                @getCurentHistoryData="handleGetHistoryData"
              ></component>
            </PanelBox>
          </el-carousel-item>
        </el-carousel>
      </template>
      
      <template #center>
        <Slider
          ref="slider"
          v-if="sliderTimeList.length > 0 && !isTyphoonActive"
          v-model="sliderValue"
          :timeList="sliderTimeList"
          :interval-duration="4000"
          immediate-play
          @change="handleSliderChange"
        />
      </template>
    </PanelLayout>
    <RiskLevelDialog ref="floodRiskDialog" />
  </div>
</template>

<script>
/**
 * [配置] 历史回溯视图容器
 * 改造说明：消除了对 p1, p4, p5 的硬编码引用，引入语义化组件；
 * 匿名化了所有硬编码地理位置，改用 MOCK 数据请求。
 */
import PanelBox from "@/components/PanelBox.vue";
import PanelLayout from "@/components/PanelLayout.vue";
import Slider from "@/components/MergeSlider/index.vue";
import RiskLevelDialog from "@/components/RiskLevelDialog/index.vue";
import { mapGetters } from 'vuex';

// 语义化组件导入
import HistoryEventPanel from "./components/HistoryEventPanel.vue";
import StatusMonitorPanel from "@/views/realTime/components/StatusMonitorPanel.vue";
import InfrastructurePanel from "@/views/realTime/components/InfrastructurePanel.vue";
import KeyDataPanel from "@/views/realTime/components/KeyDataPanel.vue";

export default {
  name: "HistoryView",
  components: {
    PanelBox,
    PanelLayout,
    Slider,
    RiskLevelDialog,
    HistoryEventPanel,
    StatusMonitorPanel,
    WaterloggingStatusPanel: StatusMonitorPanel,  // 兼容旧名称
    InfrastructurePanel,
    DrainagePipelinePanel: InfrastructurePanel,  // 兼容旧名称
    KeyDataPanel,
    KeyWaterLevelPanel: KeyDataPanel  // 兼容旧名称
  },
  data() {
    return {
      historyData: {},
      searchKeyword: '',
      radioValue: 1,
      regionValue: '',
      regionList: [],
      sliderTimeList: [],
      sliderValue: 0,
      
      paths: [
        {
          path: "1",
          panels: [
            { title: "历史事件", component: "HistoryEventPanel", changeBg: true, contentHeight: 400 },
            { title: "监测态势", component: "WaterloggingStatusPanel", contentHeight: 360 },
          ],
        },
        {
          path: "2",
          panels: [
            { title: "区域分布", component: "DrainagePipelinePanel", changeBg: true, contentHeight: 500 },
            { title: "重点站点", component: "KeyDataPanel", contentHeight: 500 },
          ],
        },
      ],
    };
  },
  computed: {
    ...mapGetters('map', ['isTyphoonActive']),
  },
  mounted() {
    this.fetchRegionList();
  },
  methods: {
    fetchRegionList() {
      // [MOCK] 匿名化行政区划接口
      setTimeout(() => {
        this.regionList = [
          { code: '001', name: '区域A' },
          { code: '002', name: '区域B' }
        ];
      }, 200);
    },
    async handleGetHistoryData(historyData) {
      console.log('[历史模块] 接收到历史数据:', historyData);

      if (historyData.silderData?.length > 0) {
        // 重置时间轴
        this.sliderTimeList = [];
        this.sliderValue = 0;

        // 等待下一帧，确保 DOM 更新
        await this.$nextTick();

        // 重置 Slider 组件
        if (this.$refs.slider) {
          this.$refs.slider.reset();
        }

        // 延迟加载，确保重置完成
        setTimeout(() => {
          // 设置新的时间序列数据
          this.sliderTimeList = historyData.silderData.map((item, index) => ({
            time: item.time || item.timeSlice,
            timeSlice: item.timeSlice || item.time,
            value: index,
            ...item
          }));

          console.log('[历史模块] 时间序列已加载，共', this.sliderTimeList.length, '个时间点');

          // 自动加载第一个时间点的数据
          if (this.sliderTimeList.length > 0) {
            this.sliderValue = 0;
            // 更新全局状态和地图
            this.updateData({
              index: 0,
              time: this.sliderTimeList[0].timeSlice,
              ...this.sliderTimeList[0]
            });
          }
        }, 100);
      }
    },
    updateData(data) {
      // 更新 Vuex 全局时间步
      this.$store.dispatch('map/updateGlobalStep', { index: data.index, time: data.time });

      // 广播数据到所有子面板
      this.broadcastData(data);
    },
    broadcastData(data) {
      this.$nextTick(() => {
        this.paths.forEach(path => {
          path.panels.forEach(panel => {
            const refName = `component-${panel.component}`;
            const componentRefs = this.$refs[refName];

            if (componentRefs) {
              const targets = Array.isArray(componentRefs) ? componentRefs : [componentRefs];
              targets.forEach((comp) => {
                if (comp && typeof comp.updateData === 'function') {
                  comp.updateData(data);
                }
              });
            }
          });
        });
      });
    },
    handleSliderChange(item) {
       const index = this.sliderTimeList.findIndex(t => t.timeSlice === item.timeSlice);
       this.updateData({
         index: index >= 0 ? index : item.value,
         time: item.timeSlice || item.time,
         ...item
       });
    },
    handleRefresh() {
      // 触发组件刷新
    }
  }
};
</script>

<style lang="scss" scoped>
.el-carousel {
    height: -webkit-fill-available;
}

::v-deep .el-carousel__indicators--outside {
    position: fixed;
    left: 20px;
    bottom: 10px;
}
  
.header-radio {
  ::v-deep .el-radio-button__inner {
    height: 35px;
  }
}

.input-waterlogging {
  z-index: 9999;
  height: 30px;
  width: 280px;
  display: flex;
  gap: 10px;
}
</style>
