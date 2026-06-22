<template>
  <div class="panel">
    <div class="panel-header-box" :class="{ 'center-title': titleCenter, 'change-bg': changeBg }">
      <div class="header-box-slot" v-if="$slots['header-box'] || $scopedSlots['header-box']">
        <slot name="header-box"></slot>
      </div>
      <div class="panel-header-left-slot" v-if="titleCenter && ($slots['header-left'] || $scopedSlots['header-left'])">
        <slot name="header-left"></slot>
      </div>
      <div class="panel-header-left">
        <div class="panel-header font_style_youshe" :data-content="title">{{ title }}</div>
      </div>
      <div class="panel-header-right-slot" v-if="$slots['header-right'] || $scopedSlots['header-right']">
        <slot name="header-right"></slot>
      </div>
    </div>
    <div class="panel-body">
      <slot></slot>
    </div>
  </div>
</template>

<script>
/**
 * 还原浅色主题。
 */
export default {
  name: 'PanelBox',
  props: {
    title: {
      type: String,
      required: true
    },
    titleCenter: {
      type: Boolean,
      default: false
    },
    changeBg: {
      type: Boolean,
      default: false
    }
  },
}
</script>

<style lang="scss" scoped>
.panel {
  display: flex;
  flex-direction: column;
  background: #fff;
  height: 100%;

  .panel-header-box {
    position: relative;
    display: flex;
    align-items: center;
    background-image: url('@/assets/images/panel_box_bg.png');
    background-size: 100% 100%;
    padding: 0 0 0 40px;
    height: 40px;
    .header-box-slot {
      position: absolute;
      right: 15px;
    }
    &.center-title {
      background-image: url('@/assets/images/panel_box_center_bg.png');
      padding: 0;
      width: 100%;
      margin: 0 auto;
      margin-top: 10px;
      
      .panel-header-left-slot {
        padding-left: 20px;
      }

      .panel-header-left {
        justify-content: center;
        flex: 1;

        .panel-header {
          text-align: center;
          letter-spacing: 10px;
          font-size: 23px;
          padding-bottom: 25px;
          padding-left: 10px;
        }
      }
    }

    .panel-header-left {
      display: flex;
      align-items: center;
      
      .panel-header-icon {
        width: 30px;
        height: 30px;
        background-image: url('@/assets/images/panel_box_icon.png');
        background-size: 100% 100%;
      }
      
      .panel-header {
        padding: 0 20px;
        background-size: 100% 100%;
        font-size: 22px;
      }
    }
    .panel-header-right-slot {
      margin-right: 10px;
    }
  }

  .change-bg {
    background-image: url('@/assets/images/panel_box_bg_change.png');
  }
  .panel-body {
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 10px;
  }
}

.select-style .el-select-dropdown__wrap {
    max-height: 26px !important;
}

</style>
