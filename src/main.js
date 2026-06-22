import Vue from 'vue'
import App from './App.vue'
import router from './router'
// import Element from 'element-ui'
import 'auto-element/lib/theme-chalk/index.css';
import AutoElement from 'auto-element'
// import './assets/styles/element-variables.scss'
import './assets/styles/index.scss'
import store from './store'
import '@/directive/index.js'
import Table from '@/components/Table'
import FormSearch from '@/components/FormSearch'
import AutoRollTable from '@/components/AutoRollTable'
import EchartPanel from '@/components/EchartPanel'
import request from '@/utils/request'

// 导入配置系统
import { applyTheme, getConfig } from '@/config'

Vue.component('Table', Table)
Vue.component('FormSearch', FormSearch)
Vue.component('AutoRollTable', AutoRollTable)
Vue.component('EchartPanel', EchartPanel)

Vue.use(AutoElement, { offset: 'body' })
Vue.config.productionTip = false
Vue.prototype.$request = request

// 应用主题配置
applyTheme()

// 将配置注入到Vue原型,方便全局访问
Vue.prototype.$config = getConfig()

// 设置页面标题
document.title = getConfig('project').project.name || '数据大屏'

new Vue({
  router,
  store,
  mounted() {
    // this.$store.dispatch('weather/setData');
    console.log('[系统] 配置已加载', this.$config)
  },
  render: h => h(App)
}).$mount('#app') 