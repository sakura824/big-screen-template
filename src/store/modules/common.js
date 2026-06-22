/**
 * [配置] 全局通用状态与业务模式管理器
 * 改造说明：引入状态机模式管理大屏的业务切换（实时监控/台风专题/历史回溯），
 * 集中管理 Autofit 缩放比例，并统一下发全局面板切换事件。
 */

// 业务模式枚举
export const BUSINESS_MODES = {
  REALTIME: 'REALTIME',       // 实时监控模式
  TYPHOON: 'TYPHOON',         // 台风防汛模式
  REHEARSAL: 'REHEARSAL'      // 历史回溯/预演模式
};

const state = {
  // 当前大屏业务模式
  currentMode: BUSINESS_MODES.REALTIME,

  // 全局缩放比例 (由 App.vue 中 autofit 设置)
  scale: 1,

  // 面板显示/隐藏状态 (全屏地图展示时隐藏面板)
  panelsVisible: true,

  // 点位详情弹窗显示状态
  pointDialogVisible: false,

  // 基础业务数据字典 (如：排水分区列表、行政区划列表)
  sectionList: []
};

const mutations = {
  SET_MODE(state, mode) {
    state.currentMode = mode;
  },
  SET_SCALE(state, scale) {
    state.scale = scale;
  },
  SET_PANELS_VISIBLE(state, visible) {
    state.panelsVisible = visible;
  },
  SET_POINT_DIALOG_VISIBLE(state, visible) {
    state.pointDialogVisible = visible;
  },
  SET_SECTION_LIST(state, list) {
    state.sectionList = list;
  }
};

const actions = {
  /**
   * 切换业务模式
   * 切换模式时自动触发状态清理，防止数据污染
   */
  switchBusinessMode({ commit, dispatch }, mode) {
    console.log(`[State Machine] 切换业务模式: ${mode}`);
    commit('SET_MODE', mode);

    // 切换模式时自动清理地图状态
    dispatch('map/resetMapState', null, { root: true });

    // 强制关闭弹窗并显示面板
    commit('SET_POINT_DIALOG_VISIBLE', false);
    commit('SET_PANELS_VISIBLE', true);
  },

  /**
   * 设置全局缩放比例 (仅在 autofit resize 时调用)
   */
  setScale({ commit }, scale) {
    commit('SET_SCALE', scale);
  },

  /**
   * 控制两侧面板显示/隐藏
   */
  setPanelsVisible({ commit }, visible) {
    commit('SET_PANELS_VISIBLE', visible);
  },

  /**
   * 控制点位弹窗状态
   */
  setPointDialogVisible({ commit }, visible) {
    commit('SET_POINT_DIALOG_VISIBLE', visible);
  },

  /**
   * [MOCK] 获取基础断面/分区字典
   */
  fetchSectionList({ commit }) {
    // 模拟数据请求
    const mockList = [
      { label: '区域A分区', value: '1' },
      { label: '区域B分区', value: '2' }
    ];
    commit('SET_SECTION_LIST', mockList);
  }
};

const getters = {
  currentMode: state => state.currentMode,
  isRealtimeMode: state => state.currentMode === BUSINESS_MODES.REALTIME,
  isTyphoonMode: state => state.currentMode === BUSINESS_MODES.TYPHOON,

  scale: state => state.scale,
  isPanelsVisible: state => state.panelsVisible,
  pointDialogVisible: state => state.pointDialogVisible,
  sectionList: state => state.sectionList
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};

