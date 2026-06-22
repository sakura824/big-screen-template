

const state = {
  typhoonList: [], // 台风列表数据
  currentTyphoon: null, // 当前选中的台风
  //台风状态
  currentStatus: null,
  //是否显示台风
  isShowTyphoon: false,
  //保存鼠标点击某个时间点对应的台风数据
  singleTyphoonData: null
}

const mutations = {
  SET_TYPHOON_LIST(state, list) {
    state.typhoonList = list
  },
  SET_CURRENT_TYPHOON(state, typhoon) {
    state.currentTyphoon = typhoon
  },
  SET_CURRENT_STATUS(state, status) {
    state.currentStatus = status
  },
  SET_IS_SHOW_TYPHOON(state, isShow) {
    state.isShowTyphoon = isShow
  },
  SET_SINGLE_TYPHOON_DATA(state, data) {
    state.singleTyphoonData = data
  }
}

const actions = {
  // 设置台风列表
  setTyphoonList({ commit }, list) {
    commit('SET_TYPHOON_LIST', list)
  },
  // 设置当前选中的台风
  setCurrentTyphoon({ commit }, typhoon) {
    commit('SET_CURRENT_TYPHOON', typhoon)
  },
  // 设置当前状态
  setCurrentStatus({ commit }, status) {
    commit('SET_CURRENT_STATUS', status)
  },
  // 设置是否显示台风
  setIsShowTyphoon({ commit }, isShow) {
    commit('SET_IS_SHOW_TYPHOON', isShow)
  },
  // 设置单个台风数据
  setSingleTyphoonData({ commit }, data) {
    commit('SET_SINGLE_TYPHOON_DATA', data)
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations
}
