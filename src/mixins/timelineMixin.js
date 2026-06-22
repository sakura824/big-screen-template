/**
 * 时间轴Mixin
 *
 * 任何需要响应时间变化的组件/页面引入即可
 *
 * 使用方法：
 * 1. import timelineMixin from '@/mixins/timelineMixin'
 * 2. mixins: [timelineMixin]
 * 3. 实现 onTimeChange(newTime, oldTime) 方法
 *
 * @example
 * export default {
 *   mixins: [timelineMixin],
 *   methods: {
 *     onTimeChange(newTime, oldTime) {
 *       console.log('时间变化:', newTime)
 *       // 加载该时间点的数据
 *       this.loadData(newTime)
 *     }
 *   }
 * }
 */

import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters('timeline', [
      'currentTime',
      'isPlaying',
      'playSpeed',
      'timeRange',
      'mode',
      'isHistoryMode',
      'isRealtimeMode'
    ])
  },

  watch: {
    /**
     * 监听时间变化
     */
    currentTime: {
      handler(newTime, oldTime) {
        if (newTime === oldTime) return

        // 调用组件的处理方法
        if (typeof this.onTimeChange === 'function') {
          this.onTimeChange(newTime, oldTime)
        } else {
          console.warn('[TimelineMixin] onTimeChange 方法未实现，组件无法响应时间变化')
        }
      },
      immediate: false  // 不立即执行，避免首次加载触发
    },

    /**
     * 监听模式切换
     */
    mode: {
      handler(newMode, oldMode) {
        if (newMode === oldMode) return

        // 调用组件的处理方法（可选实现）
        if (typeof this.onModeChange === 'function') {
          this.onModeChange(newMode, oldMode)
        }
      }
    },

    /**
     * 监听播放状态变化
     */
    isPlaying: {
      handler(isPlaying) {
        // 调用组件的处理方法（可选实现）
        if (typeof this.onPlayStatusChange === 'function') {
          this.onPlayStatusChange(isPlaying)
        }
      }
    }
  },

  methods: {
    ...mapActions('timeline', [
      'updateTime',
      'togglePlay',
      'play',
      'pause',
      'setPlaySpeed',
      'initTimeRange',
      'switchMode',
      'switchToHistory',
      'switchToRealtime',
      'reset'
    ]),

    /**
     * 时间变化回调（由组件实现，必须）
     * @param {String} newTime - 新时间
     * @param {String} oldTime - 旧时间
     */
    onTimeChange(newTime, oldTime) {
      console.warn('[TimelineMixin] onTimeChange 方法未实现，请在组件中实现该方法')
    },

    /**
     * 模式切换回调（由组件实现，可选）
     * @param {String} newMode - 新模式 realtime/history
     * @param {String} oldMode - 旧模式
     */
    // onModeChange(newMode, oldMode) {
    //   // 可选实现
    // },

    /**
     * 播放状态变化回调（由组件实现，可选）
     * @param {Boolean} isPlaying - 是否播放中
     */
    // onPlayStatusChange(isPlaying) {
    //   // 可选实现
    // },

    /**
     * 工具方法：根据时间加载数据
     * @param {String} time - 时间
     * @param {Function} apiFunction - API函数
     * @param {Object} params - 额外参数
     * @returns {Promise}
     *
     * @example
     * const data = await this.loadDataByTime(
     *   '2026-06-22 10:00:00',
     *   getMonitorDataAPI,
     *   { deviceId: '001' }
     * )
     */
    async loadDataByTime(time, apiFunction, params = {}) {
      if (!time) {
        console.warn('[TimelineMixin] loadDataByTime: time 参数为空')
        return null
      }

      if (typeof apiFunction !== 'function') {
        console.error('[TimelineMixin] loadDataByTime: apiFunction 必须是函数')
        return null
      }

      try {
        return await apiFunction({
          ...params,
          time: time
        })
      } catch (error) {
        console.error('[TimelineMixin] 加载数据失败:', error)
        return null
      }
    },

    /**
     * 工具方法：格式化时间显示
     * @param {String|Number} time - 时间
     * @param {String} format - 格式（可选）
     * @returns {String}
     */
    formatTime(time, format = 'YYYY-MM-DD HH:mm:ss') {
      if (!time) return '--'

      const date = new Date(time)
      if (isNaN(date.getTime())) {
        return '--'
      }

      // 简单的日期格式化
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
      const second = String(date.getSeconds()).padStart(2, '0')

      return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hour)
        .replace('mm', minute)
        .replace('ss', second)
    },

    /**
     * 工具方法：判断是否在历史模式
     * @returns {Boolean}
     */
    isInHistoryMode() {
      return this.mode === 'history'
    },

    /**
     * 工具方法：判断是否在实时模式
     * @returns {Boolean}
     */
    isInRealtimeMode() {
      return this.mode === 'realtime'
    }
  },

  beforeDestroy() {
    // 可选：组件销毁时的清理逻辑
    if (typeof this.onTimelineDestroy === 'function') {
      this.onTimelineDestroy()
    }
  }
}
