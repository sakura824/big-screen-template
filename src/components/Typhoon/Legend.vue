<template>
  <div class="legend-container">
    <div class="legend-title">等级</div>
    <div v-for="(level, index) in typhoonLevels" :key="level.name" class="legend-item">
      <div class="legend-color" :style="{ 
        background: `url(${require(`@/assets/images/typhoon_icon${index}.png`)})`,
        backgroundSize: '100% 100%',
       }"></div>
      <div class="legend-text">
        {{ level.name }}({{ level.level }})
        <!-- <span class="legend-speed">{{ formatSpeedRange(level.speedRange) }}</span> -->
      </div>
    </div>
    <div class="legend-title">警戒线</div>
    <div v-for="(level, index) in typhoonLines" :key="level.name" class="legend-item">
      <div class="legend-color" :style="{ 
        height: '2px',
        background: `url(${require(`@/assets/images/typhoon_line${index}.png`)})`,
        backgroundSize: '100% 100%',
       }"></div>
      <div class="legend-text">
        {{ level.name }}
      </div>
    </div>
  </div>
</template>

<script>
import { typhoonLevels, typhoonLines } from '@/assets/config/typhoon.js'

export default {
  name: 'TyphoonLegend',
  data() {
    return {
      typhoonLevels,
      typhoonLines
    }
  },
  methods: {
    formatSpeedRange(range) {
      const [min, max] = range
      if (max === Infinity) {
        return `≥${min}m/s`
      }
      return `${min}-${max}m/s`
    }
  }
}
</script>

<style lang="scss" scoped>
.legend {
  &-container {
    position: absolute;
    right: 20px;
    bottom: 20px;
    background: #fff;
    border-radius: 4px;
    border: 1px solid #0099FF;
    padding: 15px;
    color: #000;
    z-index: 1000;
  }

  &-title {
    font-size: 16px;
    margin-bottom: 10px;
    color: #0099FF;
  }

  &-item {
    display: flex;
    align-items: center;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &-color {
    width: 15px;
    height: 15px;
    margin-right: 8px;
  }

  &-text {
    font-size: 14px;
  }

  &-speed {
    margin-left: 5px;
    color: #8C8C8C;
  }
}
</style>
