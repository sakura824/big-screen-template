import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
import weather from './modules/weather'
import common from './modules/common'
import map from './modules/map'
import typhoon from './modules/typhoon'
import login from './modules/login'
import timeline from './modules/timeline'
Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    weather,
    common,
    map,
    login,
    typhoon,
    timeline
  },
  getters
})

export default store
