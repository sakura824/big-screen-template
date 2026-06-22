<template>
  <el-table-column
    :type="colData.type"
    :index="colData.index"
    :column-key="colData.columnKey"
    :label="colData.label"
    :prop="colData.prop"
    :width="colData.width"
    :min-width="colData.minWidth || '120px'"
    :fixed="colData.fixed"
    :sortable="colData.sortable"
    :formatter="colData.formatter"
    :align="colData.align || 'left'"
    :class-name="colData.className"
  >
    <template v-if="colData.children">
      <gsd-table-col
        v-for="(col, colIndex) in colData.children"
        :key="randomKey + colIndex"
        :colData="col"
        :randomKey="randomKey"
      />
    </template>

    <template v-if="colData.slot" v-slot="{ row, column, $index }">
      <slot name="default" :row="row" :column="column" :index="$index">
        {{ row[colData.prop] }}
      </slot>
    </template>
    
    <template v-else-if="colData.render" v-slot="{ row, column, $index }">
      <render-container
        :render="colData.render"
        :row="row"
        :column="column"
        :index="$index"
      />
    </template>
    
    <template v-else-if="colData.tooltip" v-slot="{ row, $index }">
      <div 
        class="cell-content" 
        v-tooltip-fit="row[colData.prop]"
        :data-cell-id="$index + '-' + colData.prop"
      >
        {{ row[colData.prop] }}
      </div>
    </template>
  </el-table-column>
</template>

<script>
/**
 * [配置] 动态表格列渲染器
 * 改造说明：移除了原有的硬编码 mixin 和手动插入 DOM 的 Tooltip 逻辑，
 * 改为统一调用 v-tooltip-fit 指令，大大精简了代码，彻底解决了大屏缩放漂移。
 */
import renderContainer from './renderContainer';

export default {
  name: 'gsdTableCol',
  components: {
    renderContainer
  },
  props: {
    colData: {
      type: Object,
      default: () => ({})
    },
    randomKey: {
      type: String,
      require: true
    }
  }
};
</script>

<style lang="scss" scoped>
.cell-content {
  position: relative;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: default;
}
</style>

