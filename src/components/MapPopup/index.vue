<template>
  <div class="map-popup">
    <!-- 头部 -->
    <div class="map-popup-header">
      <h3 class="map-popup-title">{{ detail.title }}</h3>
    </div>

    <!-- 内容区 -->
    <div class="map-popup-content">
      <div
        class="map-popup-item"
        v-for="(item, index) in detail.contents"
        :key="index"
      >
        <span class="item-label">{{ item.label }}</span>
        <span class="item-value" :style="{color: item.color || '#fff'}" :ref="`value-${index}`">{{ item.value }}</span>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="map-popup-footer">
      <div class="suggestion-btn" @click="sendSuggestion">发送建议</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MapPopup",
  props: {
    detail: {
      type: Object,
      default: () => {
        return {
          title: "监测点112",
          contents: [
            {
              label: "当前数值",
              value: "100",
            },
          ],
        };
      },
    },
  },
  data() {
    return {};
  },
  mounted() {},
  methods: {
    sendSuggestion() {
      this.$emit("send-suggestion");
      console.log("发送建议");
    },
  },
};
</script>

<style lang="scss" scoped>
.map-popup {
  &-header {
    height: 36px;
    line-height: 36px;
    background: url("@/assets/images/icon_popup_bg.png") no-repeat center center;
    background-size: 100% 100%;
    padding-left: 10px;
  }

  &-title {
    color: #fff;
    margin: 0;
    z-index: 1;
    font-size: 18px;
  }

  &-content {
    padding: 15px;
  }

  &-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    color: #fff;
    font-size: 14px;
    &:last-child {
      border-bottom: none;
    }

    .item-label {
      white-space: nowrap;
      flex-shrink: 0;
      margin-right: 8px;
      text-align: left;
    }

    .item-value {
      white-space: normal;
    //   text-align: right;
    }
  }

  &-footer {
    padding: 0 10px;
    margin-bottom: 10px;
    text-align: center;

    .suggestion-btn {
      width: 100%;
      background: #1890ff;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;

      &:hover {
        background: #40a9ff;
      }
    }
  }
}
</style>