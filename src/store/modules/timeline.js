/**
 * 时间轴状态管理
 *
 * 进度条通过此模块修改状态
 * 所有需要响应时间变化的组件/页面监听此模块
 *
 * 解耦设计：
 * - 进度条组件 → dispatch actions → 修改state
 * - 业务组件 → watch getters → 响应变化
 * - 新增页面只需引入 timelineMixin 即可自动接入
 */

export default {
  namespaced: true,

  state: {
    currentTime: null,        // 当前时间（ISO字符串或时间戳）
    isPlaying: false,         // 是否播放中
    playSpeed: 1,             // 播放速度 0.5/1/2/4
    timeRange: {              // 时间范围
      start: null,
      end: null
    },
    mode: 'realtime'          // 模式：history-历史回溯 / realtime-实时监控
  },

  getters: {
    currentTime: state => state.currentTime,
    isPlaying: state => state.isPlaying,
    playSpeed: state => state.playSpeed,
    timeRange: state => state.timeRange,
    mode: state => state.mode,

    // 是否为历史模式
    isHistoryMode: state => state.mode === 'history',

    // 是否为实时模式
    isRealtimeMode: state => state.mode === 'realtime'
  },

  mutations: {
    /**
     * 设置当前时间
     */
    SET_CURRENT_TIME(state, time) {
      state.currentTime = time
    },

    /**
     * 设置播放状态
     */
    SET_PLAYING(state, isPlaying) {
      state.isPlaying = isPlaying
    },

    /**
     * 设置播放速度
     */
    SET_PLAY_SPEED(state, speed) {
      state.playSpeed = speed
    },

    /**
     * 设置时间范围
     */
    SET_TIME_RANGE(state, { start, end }) {
      state.timeRange = { start, end }
    },

    /**
     * 设置模式
     */
    SET_MODE(state, mode) {
      state.mode = mode
    },

    /**
     * 重置状态
     */
    RESET(state) {
      state.currentTime = null
      state.isPlaying = false
      state.playSpeed = 1
      state.timeRange = { start: null, end: null }
    }
  },

  actions: {
    /**
     * 更新时间（进度条拖动/播放时调用）
     * @param {String|Number} time - 时间（ISO字符串或时间戳）
     */
    updateTime({ commit }, time) {
      commit('SET_CURRENT_TIME', time)
    },

    /**
     * 播放/暂停切换
     */
    togglePlay({ commit, state }) {
      commit('SET_PLAYING', !state.isPlaying)
    },

    /**
     * 开始播放
     */
    play({ commit }) {
      commit('SET_PLAYING', true)
    },

    /**
     * 暂停播放
     */
    pause({ commit }) {
      commit('SET_PLAYING', false)
    },

    /**
     * 修改播放速度
     * @param {Number} speed - 速度倍数 0.5/1/2/4
     */
    setPlaySpeed({ commit }, speed) {
      commit('SET_PLAY_SPEED', speed)
    },

    /**
     * 初始化时间范围
     * @param {Object} payload
     * @param {String|Number} payload.start - 开始时间
     * @param {String|Number} payload.end - 结束时间
     */
    initTimeRange({ commit }, { start, end }) {
      commit('SET_TIME_RANGE', { start, end })
    },

    /**
     * 切换模式
     * @param {String} mode - 'realtime' | 'history'
     */
    switchMode({ commit, state }, mode) {
      if (state.mode === mode) return

      commit('SET_MODE', mode)

      // 切换到实时模式时，清空时间状态
      if (mode === 'realtime') {
        commit('SET_CURRENT_TIME', null)
        commit('SET_PLAYING', false)
      }
    },

    /**
     * 切换到历史模式
     * @param {Object} payload - 可选的时间范围
     */
    switchToHistory({ dispatch }, { start, end } = {}) {
      dispatch('switchMode', 'history')

      if (start && end) {
        dispatch('initTimeRange', { start, end })
      }
    },

    /**
     * 切换到实时模式
     */
    switchToRealtime({ dispatch }) {
      dispatch('switchMode', 'realtime')
    },

    /**
     * 重置状态
     */
    reset({ commit }) {
      commit('RESET')
    }
  }
}
