<template>
  <div class="scroll-table-container">
    <div class="header-only">
      <el-table
        class="show-table-header fixed-header"
        ref="headerTable"
        :data="[{}]"
        :height="30"
        :cell-style="{ padding: '0px' }"
        :empty-text="''"
        v-bind="$attrs"
        :sort-orders="['ascending', 'descending', null]"
        @sort-change="handleSortChange"
      >
        <el-table-column
          v-for="column in columns"
          :key="column.prop"
          v-bind="column"
        />
      </el-table>
    </div>

    <div class="table-body-wrapper">
      <div 
        class="scroll-container" 
        ref="scrollContainer"
        v-auto-scroll="{
          duration: duration,
          dataLength: results.length,
          autoStart: autoScroll
        }"
      >
        <el-table
          class="scroll-table"
          ref="table"
          stripe
          :show-header="false"
          :data="results"
          :cell-style="{ padding: '0px' }"
          v-bind="$attrs"
          @row-click="rowClick"
          v-loading="loading"
          :sort-orders="['ascending', 'descending', null]"
          @sort-change="handleSortChange"
        >
          <el-table-column
            v-for="column in columns"
            :key="column.prop"
            v-bind="column"
          >
            <template slot-scope="scope">
              <slot v-if="column.slots" :name="column.prop" :index="scope.$index + 1" :info="scope.row"></slot>
              <div 
                v-else 
                class="cell-content" 
                v-tooltip-fit="column.tooltip ? formatCellValue(scope.row[column.prop], column) : ''"
              >
                {{ formatCellValue(scope.row[column.prop], column) }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * 恢复说明：还原了 Table 的特有渐变与斑马纹设计，取消了黑底白字的强加设定。
 */
import _ from 'lodash';

export default {
  name: "AutoRollTable",
  props: {
    duration: { type: Number, default: 0.4 },
    autoScroll: { type: Boolean, default: true },
    contentHeight: { type: Number, default: 300 },
    columns: { type: Array, default: () => [], required: true },
    requestParams: { type: Object, default: () => ({}) },
    requestFn: { type: Function, required: true },
    responseAdapterFn: { type: Function, default: (data) => data },
  },
  data() {
    return {
      results: [],
      loading: false,
      sortConfig: { prop: '', order: '' },
    };
  },
  async mounted() {
    await this.fetch();
    if (this.$attrs['default-sort']) {
      const { prop, order } = this.$attrs['default-sort'];
      this.sortConfig = { prop, order };
      if (prop && order) this.handleSortChange({ prop, order });
    }
  },
  methods: {
    toFixedSafe(num, digits) {
      const str = num.toFixed(digits);
      return Object.is(Number(str), -0) ? (0).toFixed(digits) : str;
    },
    formatCellValue(value, column) {
      if (column.slots || column.prop === 'index' || value === null || value === undefined || value === '') return value;
      if (column.decimalPlaces !== undefined && !isNaN(parseFloat(value))) return this.toFixedSafe(parseFloat(value), column.decimalPlaces >= 0 ? column.decimalPlaces : 2);
      if (!isNaN(parseFloat(value)) && isFinite(value)) return this.toFixedSafe(parseFloat(value), 2);
      return value;
    },
    rowClick(v) { this.$emit("rowClick", v); },
    handleSortChange({ prop, order }) {
      this.sortConfig = { prop, order };
      if (!order) { this.fetch(); return; }
      const sortedData = [...this.results].sort((a, b) => {
        let aValue = a[prop]; let bValue = b[prop];
        if (!isNaN(parseFloat(aValue)) && !isNaN(parseFloat(bValue))) { aValue = parseFloat(aValue); bValue = parseFloat(bValue); }
        if (aValue === null || aValue === undefined || aValue === '') return 1;
        if (bValue === null || bValue === undefined || bValue === '') return -1;
        if (order === 'ascending') return aValue > bValue ? 1 : -1;
        return aValue < bValue ? 1 : -1;
      });
      this.results = sortedData.map((item, index) => ({ ...item, index: index + 1 }));
    },
    async fetch() {
      if (this.loading) return;
      this.loading = true;
      try {
        const params = Object.assign(_.cloneDeep(this.requestParams), { pageSize: -1 });
        const { code, data } = await this.requestFn(params);
        const list = data?.records || (Array.isArray(data) && data);    
        if (list && list.length) {
          this.results = this.responseAdapterFn(list).map((item, index) => ({ ...item, index: item.index || index + 1 }));
        } else {
          this.results = [];
        }
      } catch (error) { console.error(error); } finally { this.loading = false; }
    },
  }
};
</script>

<style lang="scss" scoped>
.scroll-table-container {
  position: relative;
  user-select: none;
  display: flex;
  flex-direction: column;
  height: 100%;
  
  .fixed-header { position: relative; z-index: 1; flex-shrink: 0; }
  .header-only ::v-deep .el-table__body-wrapper { display: none; }
  .table-body-wrapper {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  .scroll-container {
    height: 100%;
    overflow-y: auto;
  }

  
  .cell-content {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  ::v-deep .el-table {
    background-color: transparent !important;
    
    th, tr, td {
      font-weight: normal;
      background-color: transparent !important;
      color: #000 !important; // 恢复黑色文字
      border-bottom: none !important;
    }

    .el-table__header tr {
      background: #D4EAFF !important; // 恢复表头浅蓝色
      border-radius: 6px;
    }

    .el-table__body .el-table__row--striped td {
      background: rgba(226, 238, 255, 0.4) !important; // 恢复淡蓝斑马纹
    }

    td.el-table__cell, th.el-table__cell.is-leaf {
      border-bottom: none;
      border-right-color: transparent !important;
    }

    .el-table__body-wrapper .cell { padding: 10px 0; }
    .cell { line-height: 18px; }
    th.el-table__cell.is-leaf { padding: 5px 0; }

    .el-table--enable-row-hover .el-table__body tr { margin: 10px 0; }

    .el-table__body {
      -webkit-border-vertical-spacing: 8px;
      border-spacing: 0 8px;
      border-collapse: separate;
      width: 100% !important;
    }

    .el-table--enable-row-hover .el-table__body tr:hover {
      background: linear-gradient(180deg, rgba(108, 216, 235, 0) 0%, rgba(171, 201, 238, 0.2) 100%) !important; // 恢复特定的Hover渐变
      cursor: pointer !important;
      color: #0099FF !important; // 鼠标移上去改文字颜色而不是变成白字黑底
    }
    
    ::-webkit-scrollbar {
      display: none;
      width: 0;
    }
  }
}
</style>
