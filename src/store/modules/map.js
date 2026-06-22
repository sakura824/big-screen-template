import Vue from 'vue';
import { MapRegistry } from '@/core/mapRegistry';

/**
 * [配置] 状态管理：地图与联动模块
 */
const state = {
  currentStep: 0,
  currentTimeStr: '',
  globalScale: 1,
  // 核心变更：使用对象存储不同类别的点位，防止互相覆盖
  markersByCategory: {}, 
  alarmMarkers: [],
  activeLayerConfig: { id: 'base-vec', name: '标准矢量', type: 'vec' },
  typhoonData: { visible: false, currentPath: [], focusPoint: null },
  // 新增：记录当前需要聚焦的图层边界 (经纬度数组)
  focusBounds: null 
};

const mutations = {
  SET_STEP(state, step) { state.currentStep = step; },
  SET_TIME_STR(state, timeStr) { state.currentTimeStr = timeStr; },
  SET_SCALE(state, scale) { state.globalScale = scale; },
  // 按类别设置点位
  SET_CATEGORY_MARKERS(state, { category, data }) {
    if (!data || data.length === 0) {
      Vue.delete(state.markersByCategory, category);
    } else {
      Vue.set(state.markersByCategory, category, data);
    }
  },
  SET_ALARM_MARKERS(state, data) { state.alarmMarkers = data; },
  SET_LAYER(state, config) { state.activeLayerConfig = config; },
  SET_TYPHOON(state, data) { state.typhoonData = { ...state.typhoonData, ...data }; },
  SET_FOCUS_BOUNDS(state, bounds) { state.focusBounds = bounds; }
};

const getters = {
  currentStep: state => state.currentStep,
  currentTimeStr: state => state.currentTimeStr,
  globalScale: state => state.globalScale,
  // 汇总所有类别的点位
  mapMarkers: state => {
    let all = [];
    Object.values(state.markersByCategory).forEach(list => {
      all = all.concat(list);
    });
    return [...all, ...state.alarmMarkers];
  },
  activeLayer: state => state.activeLayerConfig,
  isTyphoonActive: state => state.typhoonData.visible,
  focusBounds: state => state.focusBounds
};

const actions = {
  updateGlobalStep({ commit }, stepInfo) {
    commit('SET_STEP', stepInfo.index);
    commit('SET_TIME_STR', stepInfo.time);
  },
  toggleMapLayer({ commit }, layerConfig) {
    commit('SET_LAYER', layerConfig);
  },
  loadTyphoonMode({ commit }, isVisible) {
    commit('SET_TYPHOON', { visible: isVisible });
  },
  resetMapState({ commit }) {
    commit('SET_STEP', 0);
    commit('SET_ALARM_MARKERS', []);
    commit('SET_TYPHOON', { visible: false, currentPath: [], focusPoint: null });
    commit('SET_FOCUS_BOUNDS', null);
  },
  
  /**
   * [架构] 智能图层开关
   * 职责：接收图例 ID，查询注册表，拉取数据并分发给地图
   */
  async toggleLegendLayer({ commit }, { id, checked }) {
    if (checked) {
      const layerConfig = MapRegistry[id];
      if (layerConfig) {
        const markers = await layerConfig.fetchData();
        commit('SET_CATEGORY_MARKERS', { category: id, data: markers });
        
        // 自动提取点位进行地图聚焦
        if (markers && markers.length > 0) {
          const latlngs = markers.map(p => p.latlng);
          commit('SET_FOCUS_BOUNDS', latlngs);
        }
      }
    } else {
      // 关闭时清空对应图层
      commit('SET_CATEGORY_MARKERS', { category: id, data: [] });
    }
  }
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};
