<template>
  <div
    v-if="value"
    class="draggable-dialog"
    :style="{ left: position.x + 'px', top: position.y + 'px' }"
  >
    <div
      class="dialog-header"
      @mousedown="startDrag"
    >
      <span class="title">{{ title }}</span>
      <span class="close-btn" @click="handleClose">×</span>
    </div>
    <div class="dialog-body">
      <slot></slot>
    </div>
  </div>
</template>

<script>
/**
 * 恢复说明：还原了浅色背景和阴影，还原原始 UI 风格。
 */
export default {
  name: 'DraggableDialog',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '标题'
    }
  },
  data() {
    return {
      position: {
        x: 1700,
        y: 100
      },
      dragging: false,
      dragOffset: {
        x: 0,
        y: 0
      }
    }
  },
  methods: {
    startDrag(e) {
      this.dragging = true
      this.dragOffset = {
        x: e.clientX - this.position.x,
        y: e.clientY - this.position.y
      }
      document.addEventListener('mousemove', this.onDrag)
      document.addEventListener('mouseup', this.stopDrag)
    },
    onDrag(e) {
      if (this.dragging) {
        this.position = {
          x: e.clientX - this.dragOffset.x,
          y: e.clientY - this.dragOffset.y
        }
      }
    },
    stopDrag() {
      this.dragging = false
      document.removeEventListener('mousemove', this.onDrag)
      document.removeEventListener('mouseup', this.stopDrag)
    },
    handleClose() {
      this.$emit('input', false)
      this.$emit('close')
    }
  },
  beforeDestroy() {
    document.removeEventListener('mousemove', this.onDrag)
    document.removeEventListener('mouseup', this.stopDrag)
  }
}
</script>

<style lang="scss" scoped>
.draggable-dialog {
  position: fixed;
  width: 420px;
  height: 532px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 2000;
  pointer-events: auto;
}

.dialog-header {
  height: 50px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: url('@/assets/images/dialog_header_bg.png');
  background-size: 100% 100%;
  cursor: move;
  user-select: none;
  .title {
    font-size: 24px;
    color: #fff;
    font-weight: 500;
    position: relative;
    padding-left: 10px;
    font-family: "youshe";
    &::before {
        content: '';
        background: url("@/assets/images/dialog_header_icon.png");
        background-size: 100% 100%;
        width: 26px;
        height: 26px;
        position: absolute;
        top: 2px;
        left: -18px;
    }
  }
}


.close-btn {
  font-size: 24px;
  color: #fff;
  cursor: pointer;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #333;
}

.dialog-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>
