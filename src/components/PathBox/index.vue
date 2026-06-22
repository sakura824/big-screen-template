<template>
  <div class="path-box">
    <div
      v-for="route in routes"
      :key="route.path"
      class="path-item"
      :class="{ active: currentPath === route.path }"
      @click="handleClick(route.path)"
    >
      <div class="path-title">{{ route.meta.title }}</div>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 顶部居中路由导航组件
 * 改造说明：提取 CSS 变量，移除了硬编码颜色；
 * 保留了路由切换向上层 (Dashboard) 抛出事件的机制。
 */
export default {
  name: "PathBox",
  data() {
    return {
      currentPath: this.$route.path.split("/")[1],
    };
  },
  computed: {
    routes() {
      // 提取一级路由下配置了 name 的子路由作为主导航
      const rootRoute = this.$router.options.routes.find(item => item.path === '/');
      if (!rootRoute || !rootRoute.children) return [];
      return rootRoute.children.filter(route => route.name && route.meta && route.meta.title);
    },
  },
  watch: {
    $route(to) {
      this.currentPath = to.path.split("/")[1];
    },
  },
  methods: {
    handleClick(path) {
      if (this.currentPath === path) return;
      this.currentPath = path;
      this.$router.push(`/${path}`);
      this.$emit('pathChange', path);
    },
  },
};
</script>

<style lang="scss" scoped>
.path-box {
  position: fixed;
  top: 100px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  gap: 20px;
  transition: all var(--transition-speed-base) var(--ease-in-out-cubic);
  pointer-events: auto;

  .path-item {
    padding: 5px 30px;
    text-align: center;
    cursor: pointer;
    background-image: url('@/assets/images/router_icon.png');
    background-size: 100% 100%;
    transition: transform var(--transition-speed-fast);
    
    &:hover {
      transform: scale(1.05);
    }

    &.active {
      background-image: url('@/assets/images/router_icon_active.png');
      
      .path-title {
        color: var(--bg-color-main, #fff);
        font-weight: bold;
      }
    }

    .path-title {
      font-size: var(--font-size-large, 24px);
      color: var(--primary-blue, #0099FF);
      letter-spacing: 2px;
      transition: color var(--transition-speed-fast);
    }
  }
}
</style>

