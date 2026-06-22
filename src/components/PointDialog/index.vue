<template>
  <el-dialog
    v-if="dialogVisible"
    id="pointDialog"
    append-to-body
    top="12vh"
    :title="pointData.point && pointData.point.title ? pointData.point.title : '点位详情'"
    :visible.sync="dialogVisible"
    width="55%"
    :close-on-click-modal="false"
    @close="close"
  >
    <component 
      v-if="currentComponent"
      :is="currentComponent"
      :point-data="pointData"
    />
  </el-dialog>
</template>
  
<script>
const components = require.context('./components', true, /\.vue$/);
const componentMap = {};
components.keys().forEach(fileName => {
  const componentConfig = components(fileName);
  const componentName = componentConfig.default.name;
  if (componentName) {
    componentMap[componentName] = componentConfig.default;
  }
});

export default {
  name: "PointDialog",
  components: componentMap,
  props: {
    pointData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      dialogVisible: false,
      currentComponent: null
    };
  },
  watch: {
    pointData: {
      handler(newVal) {
        if (newVal && newVal.point && newVal.point.component) {
          this.currentComponent = newVal.point.component;
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    show() {
      this.dialogVisible = true;
      this.$store.dispatch("common/setPointDialogVisible", true);
    },
    close() {
      this.dialogVisible = false;
      this.$store.dispatch("common/setPointDialogVisible", false);
    }
  }
};
</script>
  
<style lang="scss" scoped>
/* 还原了浅色主题，去除了深色弹窗覆写 */
</style>
