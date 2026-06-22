<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
/**
 * [配置] 大屏应用根入口
 * 恢复说明：剔除了强加的深色背景覆写，恢复原生 ElementUI 组件的弹出层样式。
 */
import autofit from 'autofit.js';
import { mapActions } from 'vuex';

export default {
  name: "App",
  mounted() {
    this.initAutofit();
  },
  methods: {
    ...mapActions("common", ["setScale"]),
    initAutofit() {
      autofit.init(
        {
          dw: 1920,
          dh: 1080,
          el: "#app",
          resize: true,
          transition: 0.1,
          delay: 200,
          ignore: [
            { el: ".el-select-dropdown" },
            { el: ".el-tooltip__popper" },
            { el: ".el-cascader__dropdown" },
            { el: ".el-picker-panel" }
          ]
        },
        (scale) => {
           const appEl = document.getElementById('app');
           if (appEl) {
             const transformStr = appEl.style.transform;
             const scaleMatch = transformStr.match(/scale\(([^)]+)\)/);
             if (scaleMatch && scaleMatch[1]) {
                const parts = scaleMatch[1].split(',');
                this.setScale(parseFloat(parts[0]));
             }
           }
        }
      );
    }
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 恢复了原生外观，去除了深色覆写 */
</style>
