<template>
  <div class="typhoon-module" v-if="isTyphoonActive">
    <PanelLayout>
      <template #top-left>
        <PanelBox title="台风防汛专题" changeBg>
          <TyphoonPanel />
        </PanelBox>
      </template>
    </PanelLayout>
  </div>
</template>

<script>
/**
 * [配置] 台风专题模块入口
 * 改造说明：从原组件重构。改为监听全局 Vuex 状态 `isTyphoonActive` 控制渲染，
 * 替换了内部的 p1 组件为语义化的 TyphoonPanel。
 */
import PanelBox from "@/components/PanelBox.vue";
import PanelLayout from "@/components/PanelLayout.vue";
import TyphoonPanel from "./components/TyphoonPanel.vue";
import { mapGetters } from "vuex";

export default {
  name: "TyphoonModule",
  components: {
    PanelBox,
    PanelLayout,
    TyphoonPanel,
  },
  computed: {
    ...mapGetters("map", ["isTyphoonActive"])
  }
};
</script>

<style lang="scss" scoped>
.typhoon-module {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; // 让鼠标事件穿透到下层地图
}
</style>

