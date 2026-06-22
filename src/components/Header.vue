<template>
  <div class="header">
    <div class="datetime">
      {{ currentDateTime }}
    </div>
    <div class="title" :data-content="pageTitle">{{ pageTitle }}</div>
    <div class="user-info">
      <el-dropdown @command="handleCommand">
        <span class="user-name">
          <i class="el-icon-user"></i>
          {{ userName }}
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="logout">
            <i class="el-icon-switch-button"></i>
            退出登录
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 大屏公共头部
 * 改造说明：规范化样式和类名，移除了不必要的注释代码（如原有的天气显示代码）。
 * 优化了数据维护入口的点击事件。
 */
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import { mapActions, mapGetters } from 'vuex';

dayjs.locale("zh-cn");

export default {
  name: "CommonHeader",
  data() {
    return {
      currentDateTime: "",
      timer: null
    };
  },
  computed: {
    ...mapGetters('login', ['userName']),
    pageTitle() {
      // [配置] 可通过环境变量或传入属性修改大屏主标题
      return process.env.VUE_APP_TITLE || '大屏数据指挥中心';
    }
  },
  created() {
    this.updateDateTime();
    this.timer = setInterval(this.updateDateTime, 1000);
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },
  methods: {
    ...mapActions('login', ['logout']),
    updateDateTime() {
      const date = dayjs().format("YYYY-MM-DD HH:mm:ss");
      const week = dayjs().format("dddd");
      this.currentDateTime = `${date} ${week}`;
    },
    async handleCommand(command) {
      if (command === 'logout') {
        this.$confirm('确定要退出登录吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(async () => {
          try {
            // 执行退出登录
            await this.logout();

            // 提示成功
            this.$message.success('退出成功');

            // 延迟一小段时间确保状态已清除
            setTimeout(() => {
              // 使用 window.location 强制刷新跳转，确保页面重新加载
              window.location.href = '/login';
            }, 300);
          } catch (error) {
            console.error('退出失败:', error);
            // 即使出错也强制跳转
            window.location.href = '/login';
          }
        }).catch(() => {});
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height, 83px);
  z-index: 10;
  padding: 0 40px;
  text-align: center;
  color: var(--bg-color-main, #fff);
  background-image: url("@/assets/images/screen_header.png");
  background-size: 100% 100%;
}

.datetime {
  position: fixed;
  top: 40px;
  left: 70px;
  font-size: 20px;
  color: var(--primary-blue, #0099FF);
  font-weight: bold;
}

.user-info {
  position: fixed;
  top: 40px;
  right: 70px;

  .user-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    color: var(--primary-blue, #0099FF);
    cursor: pointer;
    padding: 8px 16px;
    border-radius: 4px;
    background: rgba(0, 153, 255, 0.1);
    border: 1px solid rgba(0, 153, 255, 0.3);
    transition: all var(--transition-speed-fast);

    &:hover {
      background: rgba(0, 153, 255, 0.2);
      border-color: rgba(0, 153, 255, 0.5);
      transform: translateY(-1px);
    }

    i {
      font-size: 18px;
    }
  }
}

.title {
  line-height: var(--header-height, 83px);
  font-size: var(--font-size-extra-large, 40px);
  font-family: var(--font-family-title, "youshe");
  letter-spacing: 2px;

  // 伪元素实现辉光字体效果
  &::before {
    z-index: -1;
    content: attr(data-content);
    position: absolute;
    text-shadow: 0px 2px 1px rgba(99, 131, 164, 0.66), 0px 0px 4px var(--primary-blue, #0099FF);
  }
}

// 覆盖 Element UI 下拉菜单样式
::v-deep .el-dropdown-menu {
  background: rgba(7, 21, 51, 0.95);
  border: 1px solid rgba(0, 153, 255, 0.3);

  .el-dropdown-menu__item {
    color: #fff;

    &:hover {
      background: rgba(0, 153, 255, 0.2);
      color: var(--primary-blue, #0099FF);
    }

    i {
      margin-right: 8px;
    }
  }
}
</style>

