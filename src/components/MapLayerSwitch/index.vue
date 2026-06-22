<template>
  <div class="region-select">
    <!-- 弹出选项容器 -->
    <transition name="el-zoom-in-top">
      <div v-show="isShow" class="popup-container">
        <div class="options-wrapper">
          <div
            v-for="item in options"
            :key="item.value"
            :class="['option-item', { 'active': isSelected(item.value) }]"
            @click="handleSelect(item)"
          >
            <div class="custom-checkbox">
              <div class="checkbox-inner"></div>
            </div>
            {{ item.label }}
          </div>
        </div>
      </div>
    </transition>
    
    <!-- 选择器触发区域 -->
    <div class="region-select-box" @click="togglePopup">
      <img 
        class="region-select-img" 
        :src="require(`@/assets/images/${regionSelectImg}.png`)" 
        alt="切换底图"
        title="切换底图"
      >
    </div>
  </div>
</template>

<script>
/**
 * [配置] 地图底图切换组件
 * 改造说明：精简了无用的注释，增加了平滑动画效果，并提取样式颜色为CSS变量，
 * 与 Dashboard 和地图引擎的接口保持一致。
 */
export default {
  name: 'MapLayerSwitch',
  props: {
    options: {
      type: Array,
      default: () => [
        { label: '影像图', value: 'img' }, 
        { label: '科技蓝', value: 'vec' },
        { label: '经典白', value: 'default_vec' }
      ]
    },
    multiple: { type: Boolean, default: false },
    regionSelectImg: { type: String, default: 'layer_switch' }
  },
  data() {
    return {
      isShow: false,
      selectedValues: this.multiple ? [] : 'vec' // [配置] 默认使用科技蓝
    }
  },
  computed: {
    selectedItems() {
      if (this.multiple) {
        return this.options.filter(item => this.selectedValues.includes(item.value));
      }
      return this.options.find(item => item.value === this.selectedValues) || null;
    }
  },
  created() {
    this.$nextTick(() => {
      this.$emit('change', this.selectedItems);
    });
  },
  methods: {
    togglePopup() {
      this.isShow = !this.isShow;
    },
    isSelected(value) {
      if (this.multiple) return this.selectedValues.includes(value);
      return this.selectedValues === value;
    },
    handleSelect(item) {
      if (this.multiple) {
        const index = this.selectedValues.indexOf(item.value);
        if (index > -1) this.selectedValues.splice(index, 1);
        else this.selectedValues.push(item.value);
      } else {
        this.selectedValues = item.value;
        this.isShow = false;
      }
      this.$emit('change', this.selectedItems);
    }
  }
}
</script>

<style lang="scss" scoped>
$height: 41px;

.region-select {
  position: relative;
  pointer-events: auto;
  display: flex;
  width: fit-content;
  margin-top: 20px;
  
  .region-select-box {
    display: flex;
    align-items: center;
    position: relative;
    cursor: pointer;
    transition: transform var(--transition-speed-fast);
    
    &:hover {
      transform: scale(1.1);
    }

    .region-select-img {
      left: 0;
      top: 0;
      width: 40px;
    }
  }
  
  .popup-container {
    position: absolute;
    right: $height + 10px;
    margin-top: 2px;
    margin-left: 10px;
    background: var(--bg-color-main, #fff);
    border-radius: 4px;
    padding: 4px;
    z-index: 999;
    white-space: nowrap;
    color: var(--text-color-primary, #000);
    line-height: $height;
    border: 1px solid var(--primary-blue, #1d97ea);
    
    .options-wrapper {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;
      
      .option-item {
        display: flex;
        align-items: center;
        padding: 0 16px;
        height: 32px;
        line-height: 32px;
        border-radius: 4px;
        cursor: pointer;
        white-space: nowrap;
        flex: 0 0 auto;
        
        .custom-checkbox {
          width: 16px;
          height: 16px;
          border: 1px solid var(--border-color-base, rgba(0, 0, 0, 0.5));
          border-radius: 2px;
          margin-right: 8px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;

          .checkbox-inner {
            width: 8px;
            height: 8px;
            border-radius: 1px;
            background: transparent;
            transition: background var(--transition-speed-fast);
          }
        }
        
        &:hover {
          color: var(--primary-blue, rgb(14, 146, 255));
          .custom-checkbox {
            border-color: var(--primary-blue, rgba(14, 146, 255, 0.8));
          }
        }
        
        &.active {
          color: var(--accent-cyan, rgba(14, 146, 255, 1));
          font-weight: bold;
          
          .custom-checkbox {
            border-color: var(--accent-cyan, rgba(14, 146, 255, 1));
            .checkbox-inner {
              background: var(--accent-cyan, rgba(14, 146, 255, 1));
            }
          }
        }
      }
    }
  }
}
</style>

