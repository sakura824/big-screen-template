<template>
    <div class="legend_all" :style="legendStyle">
      <transition name="fade">
        <div class="legend_box" v-show="!isCollapsed">
          <div class="content_box">
            <div>
              <template v-if="choose">
                <div class="legend">
                  <el-checkbox
                      v-for="(item, index) in localLegendList"
                      :key="index"
                      :value="item.checked"
                      v-model="item.checked"
                      @change="handleCheckboxChange(item)"
                  >
                    <div class="legend_item">
                      <div
                        class="legend_item_icon"
                        :style="{
                          background: 'url(' + (item.icon ? require(`@/assets/images/legendIcon1/${item.icon}`) : '') + ')',
                          'background-size': '100% 100%',
                          width: '20px',
                          height: '21px',
                        }"
                      ></div>
                      <div class="legend_item_text">{{ item.name }}</div>
                    </div>
                  </el-checkbox>
                </div>
              </template>
              <template v-else>
                <div class="choose_legend">
                  <div
                      v-for="(item, index) in localLegendList"
                      :key="index"
                  >
                    <div class="choose_legend_item">
                      <div
                        class="choose_legend_item_icon"
                        :style="chooseIconStyle(item)"
                      ></div>
                      <div class="choose_legend_item_text">{{ item.name }}</div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </transition>
      <div class="icon_box" @click="toggleCollapse"></div>
    </div>
  </template>

<script>
/**
 * [纯净 UI 组件] 动态地图图例
 * 改造说明：完全剥离了 Vuex 和外部配置文件的依赖。
 * 它现在只负责接收 `legends` 数组渲染样式，并在点击时 `emit` 事件。
 * 可以随意复制到任何 Vue 项目中使用。
 */
import _ from 'lodash';

export default {
  name: "MapLegend",
  props: {
    // 外部传入的图例数据源
    legends: {
      type: Array,
      default: () => [],
      required: true
    },
    // 是否显示复选框
    choose: { type: Boolean, default: true },
    // 强制折叠状态 (由外部控制)
    forceCollapse: { type: Boolean, default: false },
    // 布局控制
    isPosition: { type: Boolean, default: false },
    positionLeft: { type: Number, default: 5 },
    positionBottom: { type: Number, default: 0 },
    usePercentage: { type: Boolean, default: false },
  },
  data() {
    return {
      localLegendList: [],
      internalCollapsed: false,
    };
  },
  computed: {
    isCollapsed() {
      // 外部强制折叠优先，否则使用内部状态
      return this.forceCollapse || this.internalCollapsed;
    },
    legendStyle() {
      if (!this.isPosition) return { position: 'relative' };
      const unit = this.usePercentage ? '%' : 'px';
      return {
        position: 'absolute',
        left: `${this.positionLeft}${unit}`,
        bottom: `${this.positionBottom}${unit}`,
      };
    },
    chooseIconStyle() {
      return (item) => {
        if (item.backgroundColor) {
          return { background: item.backgroundColor, width: '12px', height: '12px' };
        }
        return {
          background: item.icon ? `url(${require(`@/assets/images/legendIcon1/${item.icon}`)})` : 'none',
          backgroundSize: '100% 100%'
        };
      };
    }
  },
  watch: {
    legends: {
      handler(newVal) {
        // 深拷贝外部数据，避免直接修改 props 报错
        this.localLegendList = _.cloneDeep(newVal);
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    toggleCollapse() {
      this.internalCollapsed = !this.internalCollapsed;
      this.$emit('collapse-change', this.isCollapsed);
    },
    handleCheckboxChange(item) {
      // 纯粹向外抛出事件，不关心具体业务怎么处理
      this.$emit("change", { 
        id: item.id, 
        checked: item.checked,
        originalItem: item // 将完整项也透传出去，方便外部使用
      });
    },
    // 提供给外部调用的清空方法
    resetLegend() {
      this.localLegendList.forEach(item => {
        if (item.checked) {
          item.checked = false;
          this.handleCheckboxChange(item);
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
  .legend_all {
    margin-top: 20px;
    pointer-events: auto;
    z-index: 1000;
  }
  .activeIcon {
    color: #0099FF;
    box-shadow: inset 0px 0px 15px 1px #0099FF;
  }
  .icon_box {
    width: 30px;
    height: 30px;
    background: url('@/assets/images/legend_icon.png');
    background-size: 100% 100%;
    margin-top: 5px;
    cursor: pointer;
  }
  .legend_box {
    background-color: #fff;
    border: 1px solid #0099FF;
    border-radius: 4px;
    color: #0099FF;
    padding: 10px;
    border-radius: 3px;
    pointer-events: auto;
    .content_box {
      .title {
        display: flex;
        align-items: center;
        height: 40px;
        cursor: pointer;
        .text_style {
          font-size: 14px;
          font-weight: bold;
        }
        .arrow {
          width: 0;
          height: 0;
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 5px solid #0099FF;
          transition: transform 0.3s;
          margin-right: 10px;
          margin-left: 10px;
          &.arrow-up {
            transform: rotate(180deg);
          }
        }
      }
      .legend {
        .el-checkbox {
          .legend_item {
            display: flex;
            align-items: center;
            margin-bottom: 14px;
            margin-right: 0;
            cursor: pointer;
            .legend_item_icon {
              width: 18px;
              height: 18px;
            }
            .legend_item_text {
              font-size: 15px;
              margin-left: 5px;
              white-space: nowrap;
            }
            &:hover {
              color: #0099FF;
            }
          }
        }
      }
  
      .choose_legend {
        padding-bottom: 5px;
        .choose_legend_item {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          margin-right: 10px;
          .choose_legend_item_icon {
            width: 18px;
            height: 18px;
          }
          .choose_legend_item_text {
            font-size: 15px;
            margin-left: 4px;
            line-height: 22px;
            white-space: nowrap;
          }
        }
      }
    }
  }
  
  ::v-deep .el-checkbox {
    margin-right: 10px !important;
    display: flex;
    color: #000;
    .el-checkbox__inner {
      border-radius: 4px;
      width: 18px;
      height: 18px;
      box-shadow: none;
      background: transparent;
      border: 1px solid #0099FF;
    }
    .is-checked .el-checkbox__inner {
      &::after {
        border-color: #0099FF;
        top: 28%;
        left: 40%;
      }
      box-shadow: none;
      background: transparent;
      border: 1px solid #0099FF;
    }
    .el-checkbox__input {
      display: none;
      order: 2;
    }
    .el-checkbox__label {
      flex: 1;
      order: 1;
      padding-left: 0;
      color: #000;
    }
    .el-checkbox.is-dark, .el-checkbox__label {
      color: #000 !important;
    }
    .el-checkbox__input.is-checked+.el-checkbox__label {
      color: #0099FF !important;
    }
  }

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
