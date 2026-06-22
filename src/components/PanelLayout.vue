<template>
  <div class="panels-layout">
    <div class="top-panels">
      <!-- 动态渲染所有侧边栏插槽 -->
      <template v-for="slotName in sideSlotNames">
        <div v-if="$scopedSlots[slotName] || $slots[slotName]" 
          :key="slotName"
          v-show="isPanelsVisible" 
          class="side-panel slide-right-enter-active"
          :style="{ '--panel-width': panelWidth }">
          <slot :name="slotName"></slot>
          <div class="bottom_bg"></div>
        </div>
      </template>
      <div class="center-panel">
        <slot name="center"></slot>
        
        <div v-if="hasBottomPanels" 
          class="bottom-panels slide-up-enter-active" 
          :style="{
            'height': isPanelsVisible ? '240px' : '0px'
          }">
          <div v-show="hasBottomCenter && isPanelsVisible" class="bottom-center-panel">
            <slot name="bottom-center"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * 恢复浅色主题
 */
import '@/assets/styles/transitions.scss'
import { mapGetters } from 'vuex'
import PanelBox from '@/components/PanelBox.vue'

export default {
  name: 'PanelLayout',
  components: {
    PanelBox
  },
  props: {
    shouldAnimate: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    ...mapGetters('common', ['isPanelsVisible']),
    sideSlotNames() {
      const allSlots = { ...this.$slots, ...this.$scopedSlots };
      const slotNames = Object.keys(allSlots);
      return slotNames.filter(name => 
        name.startsWith('panel-') || 
        name.startsWith('side-') || 
        name.startsWith('top-left')
      ).sort();
    },
    hasBottomCenter() {
      return !!(this.$slots['bottom-center'] || this.$scopedSlots['bottom-center']);
    },
    hasBottomPanels() {
      return this.hasBottomCenter
    },
    panelWidth() {
      return this.sideSlotNames.length > 1 ? '380px' : '600px'
    }
  },
}
</script>

<style lang="scss" scoped>
.panels-layout {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  pointer-events: none;
  z-index: 2;
}

.top-panels {
  width: 100%;
  flex: 1;
  display: flex;
  gap: 20px;
  height: 100%;
}

.side-panel {
  margin: 20px;
  margin-right: 0;
  width: var(--panel-width, 420px);
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  background: #fff;
  flex-shrink: 0; 

  .bottom_bg {
    background: url('@/assets/images/panel-layout-bottom.png');
    background-size: 100% 100%;
    width: 100%;
    height: 10px;
  }
}

.center-panel {
  position: relative;
  flex: 1;
  pointer-events: none;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  > :first-child {
    margin-top: auto;
  }
}

.bottom-panels {
  left: 0;
  right: 0;
  bottom: 0;
  transition: height 0.3s ease;
}

.bottom-center-panel {
  width: 100%;
  pointer-events: auto;
  min-width: 500px;
}

.panel-content {
  padding: 10px;
  color: #666;
  line-height: 1.6;
}
</style>
