<template>
  <div class="statistics-box" @click="handleClick">
    <div class="statistics-list">
      <div
        v-for="(item, index) in statistics"
        @click.stop="handleItemClick(item, index)"
        :key="index"
        class="stat-item"
        :class="{ 'active': activeIndexes.includes(index) }"
      >
        <div class="top-side">
          <div class="top-icon"
            v-if="item.level"
            :style="{
              backgroundImage: `url(${require(`@/assets/images/statistics/risk_icon${item.level}.png`)})`
            }"
          ></div>
          <div class="top-title">{{ item.label }}</div>
        </div>
        <div class="bottom-side"
          v-if="item.level"
          :style="{
            backgroundImage: `url(${require(`@/assets/images/statistics/risk_bg${item.level}.png`)})`
          }"
        >
          <div class="stat-content">
            <div class="number-with-unit" :style="{ color: item.numberColor || item.color || 'var(--text-color-primary)' }">
              <span class="number">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 风险等级专用统计盒
 * 改造说明：专门用于展示带有特定风险背景框和Icon的统计项，
 * 增加了 active 状态下的 CSS 变量支持。
 */
export default {
  name: 'StatisticsBoxRisk',
  props: {
    statistics: {
      type: Array,
      default: () => []
      // 结构: [{ value: 数值, label: 标题, level: 风险等级数字标识(用于加载对应图片) }]
    }
  },
  data() {
    return {
      activeIndexes: [],
    }
  },
  methods: {
    handleClick() {
      this.$emit('click');
    },
    handleItemClick(item, index) {
      const idx = this.activeIndexes.indexOf(index);
      if (idx === -1) {
        this.activeIndexes.push(index);
      } else {
        this.activeIndexes.splice(idx, 1);
      }
      this.$emit('itemClick', {
        item,
        index,
        isSelected: idx === -1,
        selectedItems: this.statistics.filter((_, i) => this.activeIndexes.includes(i))
      });
    }
  }
}
</script>

<style lang="scss" scoped>
$height: 85px;

.statistics-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stat-item {
  text-align: center;
  height: $height;
  width: 76px;
  transition: all var(--transition-speed-fast) ease;
  cursor: pointer;
  border-radius: 4px;

  &.active .top-title {
    color: var(--accent-cyan);
    font-weight: bold;
  }
}

.top-side {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-bottom: 10px;

  .top-icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    background-size: 100% 100%;
  }

  .top-title {
    flex: 1;
    text-align: center;
    font-size: 14px;
    color: var(--text-color-secondary);
    transition: color 0.3s;
  }
}

.bottom-side {
  height: 50px;
  text-align: center;
  background-size: 100% 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-content {
  width: 100%;
  color: var(--text-color-primary);
}

.number-with-unit {
  .number {
    font-size: 24px;
    font-weight: bold;
    font-family: 'youshe';
  }
}
</style>

