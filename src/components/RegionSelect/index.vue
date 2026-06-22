<template>
  <div class="region-select">
    <!-- 选择器触发区域 -->
    <div class="region-select-box">
      <!-- 左侧装饰图标 -->
      <img 
        class="region-select-img" 
        :src="require(`@/assets/images/${regionSelectImg}.png`)" 
        alt="region icon"
      >
      <!-- 触发按钮 -->
      <div class="select-trigger" @click="togglePopup">
        {{ displayText }}
        <img 
          src="@/assets/images/region_select_arrow.png" 
          alt="arrow"
        >
      </div>
    </div>
    
    <!-- 弹出选项容器 -->
    <div 
      v-show="isShow" 
      class="popup-container" 
    >
      <!-- 选项列表容器 -->
      <div class="options-wrapper">
        <div
          v-for="item in options"
          :key="item.value"
          :class="['option-item', { 'active': isSelected(item.value) }]"
          @click="handleSelect(item)"
        >
          <!-- 自定义复选框 -->
          <div class="custom-checkbox">
            <div class="checkbox-inner"></div>
          </div>
          {{ item.label }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RegionSelect',
  
  props: {
    // 选项数据
    options: {
      type: Array,
      default: () => [],
      // 数据格式: [{ label: '选项1', value: 1 }]
    },
    // 是否支持多选
    multiple: {
      type: Boolean,
      default: false
    },
    // 触发器显示文本
    triggerText: {
      type: String,
      default: '请选择'
    },
    // 左侧图标名称
    regionSelectImg: {
      type: String,
      default: 'region_select_1'
    }
  },

  data() {
    return {
      // 控制弹出层显示隐藏
      isShow: false,
      // 已选值，多选为数组，单选为字符串
      selectedValues: this.multiple ? [] : ''
    }
  },

  computed: {
    /**
     * 计算显示文本
     * @returns {string} 显示文本
     */
    displayText() {
      if (this.multiple) {
        // 多选模式
        if (!this.selectedValues.length) {
          return this.triggerText
        }
        // 找出所有选中项的label
        const selectedLabels = this.options
          .filter(item => this.selectedValues.includes(item.value))
          .map(item => item.label)
        return selectedLabels.join('、')
      } else {
        // 单选模式
        if (!this.selectedValues) {
          return this.triggerText
        }
        // 找出选中项的label
        const selectedItem = this.options.find(item => item.value === this.selectedValues)
        return selectedItem ? selectedItem.label : this.triggerText
      }
    },
    /**
     * 获取当前选中的完整选项数据
     * @returns {Array|Object} 选中的选项数据
     */
    selectedItems() {
      if (this.multiple) {
        // 多选模式返回选中项数组
        return this.options.filter(item => this.selectedValues.includes(item.value))
      } else {
        // 单选模式返回选中项对象
        return this.options.find(item => item.value === this.selectedValues) || null
      }
    }
  },

  methods: {
    /**
     * 切换弹出层显示状态
     */
    togglePopup() {
      this.isShow = !this.isShow
    },

    /**
     * 判断选项是否被选中
     * @param {string|number} value - 选项值
     * @returns {boolean} 是否选中
     */
    isSelected(value) {
      if (this.multiple) {
        return this.selectedValues.includes(value)
      }
      return this.selectedValues === value
    },

    /**
     * 处理选项选择
     * @param {Object} item - 选项对象
     */
    handleSelect(item) {
      if (this.multiple) {
        const index = this.selectedValues.indexOf(item.value)
        if (index > -1) {
          this.selectedValues.splice(index, 1)
        } else {
          this.selectedValues.push(item.value)
        }
      } else {
        this.selectedValues = item.value
        this.isShow = false
      }
      
      // 触发change事件，发送完整选中项数据
      this.$emit('change', this.selectedItems)
    }
  }
}
</script>

<style lang="scss" scoped>
// 组件高度变量
$height: 41px;

.region-select {
  position: relative;
  pointer-events: auto;
  display: flex;
  width: fit-content;
  // 选择器主体样式
  .region-select-box {
    display: flex;
    align-items: center;
    position: relative;

    // 左侧图标样式
    .region-select-img {
      // position: absolute;
      left: 0;
      top: 0;
      width: 46px;
    }

    // 触发按钮样式
    .select-trigger {
      height: $height;
      line-height: $height;
      padding: 0 10px 0 30px;
      background: url('@/assets/images/region_select_bg.png');
      background-size: 100% 100%;
      border-radius: 4px;
      color: #fff;
      cursor: pointer;
      position: relative;
      text-align: center;
      margin-left: 40px;

      // 添加文本溢出处理
      max-width: 200px; // 可以根据需要调整
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      
      img {
        margin-left: 8px; // 给箭头图标加一点间距
        width: 12px;
        height: 12px;
      }
    }
  }
  
  // 弹出层容器样式
  .popup-container {
    margin-left: 20px;
    // 渐变背景
    background: linear-gradient( 
      224deg, 
      rgba(1,50,111,0.4) 0%,
      rgba(0,153,255,0.3) 99%
    ),
    linear-gradient( 
      168deg, 
      rgba(0,121,255,0.1) 0%,
      rgba(0,78,255,0) 100%
    ),
    linear-gradient( 
      180deg, 
      rgba(0,189,255,0.2) 5%,
      rgba(0,78,255,0) 100%
    );
    border-radius: 4px;
    padding: 4px;
    z-index: 999;
    white-space: nowrap;
    color: #fff;
    line-height: $height;

    // 选项列表容器样式
    .options-wrapper {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;
      
      // 选项样式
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
        
        // 自定义复选框样式
        .custom-checkbox {
          width: 16px;
          height: 16px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 2px;
          margin-right: 8px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;

          // 复选框内部选中标记
          .checkbox-inner {
            width: 8px;
            height: 8px;
            border-radius: 1px;
            background: transparent;
            transition: all 0.2s;
          }
        }
        
        // 悬浮状态
        &:hover {
          color: rgba(17, 254, 255, 1);
          .custom-checkbox {
            border-color: rgba(17, 254, 255, 0.8);
          }
        }
        
        // 选中状态
        &.active {
          color: rgba(17, 254, 255, 1);
          
          .custom-checkbox {
            border-color: rgba(17, 254, 255, 1);
            
            .checkbox-inner {
              background: rgba(17, 254, 255, 1);
            }
          }
        }
      }
    }
  }
}
</style>