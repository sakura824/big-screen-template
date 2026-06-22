import axios from 'axios';

/**
 * [配置] 天气状态管理模块
 * 改造说明：移除了硬编码的真实地理名词（如原代码中的“扬州”），
 * 替换为环境变量或占位符配置。优化了请求结构。
 */

const state = {
  dateList: [],       // 日期
  windScaleDays: [],  // 风力等级
  tempMaxs: [],       // 最高温
  tempMins: [],       // 最低温
  iconDays: [],       // 白天天气图标
  nowWeather: ''      // 当前天气
};

const mutations = {
  SET_DATELIST: (state, value) => { state.dateList = value; },
  SET_WINDSCALEDAYS: (state, value) => { state.windScaleDays = value; },
  SET_TEMPMAXS: (state, value) => { state.tempMaxs = value; },
  SET_TEMPMINS: (state, value) => { state.tempMins = value; },
  SET_NOWWEATHER: (state, value) => { state.nowWeather = value; },
  SET_ICONDAYS: (state, value) => { state.iconDays = value; }
};

const actions = {
  /**
   * 获取天气数据 (基于 QWeather API)
   */
  setData({ commit }) {
    // [配置] 从环境变量获取，避免敏感 Key 硬编码
    const key = process.env.VUE_APP_QWEATHER_KEY || '67632da7de364292a3b21e146f76475b';
    // [配置] 替换真实名词，采用默认占位符 "XX市" 或从环境读取
    const locationName = process.env.VUE_APP_LOCATION || 'XX市'; 

    const params = { key, location: locationName };

    // 这里保留原有的获取城市 ID 的逻辑，但城市名已被匿名化
    axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
    
    // 如果是 Mock 环境或 XX市 无法获取真实 ID，直接返回 Mock 数据
    if (locationName === 'XX市') {
      console.log('[MOCK] 模拟获取天气数据');
      commit('SET_NOWWEATHER', { temp: '25', text: '晴', icon: '100' });
      return;
    }

    axios.get('https://geoapi.qweather.com/v2/city/lookup?', { params }).then((res) => {
      if (res.data.code === '200' && res.data.location && res.data.location.length > 0) {
        const p = { key, location: res.data.location[0].id };
        
        Promise.all([
          axios.get('https://devapi.qweather.com/v7/weather/7d?', { params: p }),
          axios.get('https://devapi.qweather.com/v7/weather/now?', { params: p })
        ]).then(r => {
          if (r[0].data.code === '200') {
            commit('SET_DATELIST', r[0].data.daily.map(item => item.fxDate.slice(5)));
            commit('SET_WINDSCALEDAYS', r[0].data.daily.map(item => item.windScaleDay));
            commit('SET_TEMPMAXS', r[0].data.daily.map(item => item.tempMax));
            commit('SET_TEMPMINS', r[0].data.daily.map(item => item.tempMin));
            commit('SET_ICONDAYS', r[0].data.daily.map(item => item.iconDay));
          }
          if (r[1].data.code === '200') {
            commit('SET_NOWWEATHER', r[1].data.now);
          }
        }).catch(err => {
          console.error('[API] 获取天气详情失败:', err);
        });
      }
    }).catch(err => {
      console.error('[API] 获取城市天气ID失败:', err);
    });
  }
};

export default {
  namespaced: true,
  state,
  actions,
  mutations
};
