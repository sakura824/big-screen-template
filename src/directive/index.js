import Vue from 'vue';
import tooltipFit from './modules/tooltipFit';
import autoScroll from './modules/autoScroll';

// 批量注册自定义指令
const directives = {
  'tooltip-fit': tooltipFit,
  'auto-scroll': autoScroll
};

Object.keys(directives).forEach(key => {
  Vue.directive(key, directives[key]);
});

export default directives;

