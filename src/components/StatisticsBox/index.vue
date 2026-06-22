<template>
  <div class="statistics-box" @click="handleClick">
    <div class="statistics-list">
      <div
        v-for="(item, index) in statistics"
        @click.stop="handleItemClick(item, index)"
        :key="index"
        :class="['stat-item', { 'active': activeIndexes.includes(index) }]"
      >
        <div class="left-side" v-if="item.imgSrc || imgSrc">
          <img :src="require(`@/assets/images/statistics/${item.imgSrc || imgSrc}.png`)" class="stat-img">
        </div>
        <div class="right-side">
          <div class="stat-content">
            <div class="number-with-unit" :style="{ color: item.numberColor || item.color || 'var(--text-color-primary)' }">
              <span class="number">{{ item.value }}</span>
              <span class="unit" v-if="item.unit">{{ item.unit }}</span>
            </div>
            <div class="title" :style="{ color: 'var(--text-color-secondary)' }">{{ item.label || item.title }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * [配置] 通用统计数值展示盒
 * 改造说明：统一化大屏上方常见的数据统计卡片。支持可选图标、可选单位，
 * 并支持动态颜色配置（结合 _variables.scss 中的风险颜色变量使用）。
 */
export default {
  name: 'StatisticsBox',
  props: {
    // 默认回退图标名
    imgSrc: {
      type: String,
      default: '' 
    },
    statistics: {
      type: Array,
      required: true,
      // 结构: [{ value: 数值, label/title: 标题, unit?: 单位, color?: 颜色, imgSrc?: 独立图标 }]
      validator: (value) => value.every(item => item.value !== undefined && (item.label !== undefined || item.title !== undefined))
    }
  },
  data() {
    return {
      activeIndexes: []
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
$height: 52px;

.statistics-box {
  width: 100%;
}

.statistics-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stat-item {
  flex: 1;
  height: $height;
  display: flex;
  align-items: center;
  justify-content: space-around;
  transition: all var(--transition-speed-fast) var(--ease-in-out-cubic);
  padding: 8px 12px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.02); // 轻微底色区分卡片
  border: 1px solid #c0e5f3;

  &.active, &:hover {
    background: rgba(0, 153, 255, 0.1);
    border-color: rgba(0, 153, 255, 0.3);
    cursor: pointer;
  }
}

.left-side {
  margin-right: 16px;
  flex-shrink: 0;
}

.stat-img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.right-side {
  flex: 1;
  display: flex;
  align-items: center;
}

.stat-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.number-with-unit {
  display: flex;
  align-items: baseline;
  margin-bottom: 2px;

  .number {
    font-size: var(--font-size-large, 24px);
    font-weight: bold;
    font-family: 'youshe'; // 使用特定数字字体
    line-height: 1;
  }

  .unit {
    font-size: var(--font-size-small, 14px);
    font-weight: normal;
    margin-left: 4px;
    opacity: 0.8;
  }
}

.title {
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

