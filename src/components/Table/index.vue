<template>
  <div class="gsd-table" :class="{ noPaginated: !isPaginated || isScrollLoad }" ref="tableWrapper">
    <el-table
      class="gsd-table-el"
      v-loading="loading"
      ref="table"
      :data="results"
      :height="height"
      :max-height="maxHeight"
      :stripe="stripe"
      :border="border"
      :size="size"
      :fit="fit"
      :row-style="rowStyle"
      :show-header="showHeader"
      :highlight-current-row="highlightCurrentRow"
      :row-class-name="rowClassName"
      :header-cell-style="headerCellStyle"
      @selection-change="selectionChange"
      @row-click="rowClick"
      @sort-change="sortChange"
    >
      <gsdTableCol
        v-for="(colData, colDataIndex) in tableColumns"
        :key="randomKey + colDataIndex"
        :randomKey="randomKey"
        :col-data="colData"
        v-slot="{ row, column, index }"
      >
        <template v-if="colData.slot">
          <slot :name="colData.slot" :row="row" :column="column" :index="index"></slot>
        </template>
      </gsdTableCol>
    </el-table>

    <TablePagination 
      v-if="isPaginated && !isScrollLoad"
      :pageTotal="total"
      :pagePageSize.sync="pageSize"
      :pageCurrentPage.sync="currentPage"
      @page-size-change="fetch"
      @page-current-change="fetch"
    />
  </div>
</template>

<script>
/**
 * [配置] 业务通用动态数据表格
 * 恢复说明：去除了 loading 黑底白字，还原为 Element UI 默认的浅色 Loading；
 * 还原了表格黑字、浅蓝斑马纹的设计。
 */
import elementTableMixin from './mixins/elementTableMixin';
import elementPageMixin from './mixins/elementPageMixin';
import gsdTableCol from './components/TableCol.vue';
import TablePagination from './components/pagination.vue';
import _ from 'lodash';

export default {
  name: 'Table',
  components: { gsdTableCol, TablePagination },
  mixins: [elementTableMixin, elementPageMixin],
  props: {
    tableColumns: { type: Array, required: true },
    requestParams: { type: Object, default: () => ({}) },
    requestFn: { type: Function, required: true },
    responseAdapterFn: { type: Function, default: data => data },
    isPaginated: { type: Boolean, default: true },
    isAuto: { type: Boolean, default: true },
    isScrollLoad: { type: Boolean, default: false },
    bottomOffset: { type: Number, default: 50 }
  },
  data() {
    return {
      results: [],
      loading: false,
      currentPage: 1,
      pageSize: 15,
      total: 0,
      lastParamStr: '',
      randomKey: '',
      isLoading: false,
      hasMore: true,
    };
  },
  watch: {
    tableColumns() { this.randomKey = Math.floor(Math.random() * 10000).toString(); }
  },
  mounted() { if (this.isScrollLoad) this.initScrollLoad(); },
  async created() { if (this.isAuto) this.fetch(); },
  methods: {
    initScrollLoad() {
      const elTableBody = this.$refs.table.$el.querySelector('.el-table__body-wrapper');
      if (elTableBody) elTableBody.addEventListener('scroll', this.handleScroll);
    },
    handleScroll(e) {
      if (!this.isScrollLoad || this.isLoading || !this.hasMore) return;
      const { scrollHeight, scrollTop, clientHeight } = e.target;
      if (scrollHeight - scrollTop - clientHeight <= this.bottomOffset) this.loadMore();
    },
    async loadMore() {
      if (this.isLoading) return;
      this.isLoading = true;
      this.currentPage++;
      await this.fetch();
      this.isLoading = false;
    },
    checkPageNumber() {
      const paramStr = JSON.stringify(this.requestParams);
      if (paramStr !== this.lastParamStr) {
        this.currentPage = 1;
        this.lastParamStr = paramStr;
        if (this.isScrollLoad) this.hasMore = true;
      }
    },
    async fetch() {
      await this.$nextTick();
      this.checkPageNumber();
      
      const params = {
        ..._.cloneDeep(this.requestParams),
        pageSize: this.isPaginated ? this.pageSize : -1,
        pageNo: this.currentPage
      };

      this.loading = true;
      try {
        const { code, data } = await this.requestFn(params);
        const list = Array.isArray(data) ? data : (data?.records || data?.pageResult?.records || []);
        
        if (code === 200 && list) {
          if (this.isPaginated) this.total = Number(data.total || data.totalCount || data?.pageResult?.total || list.length);
          if (this.isScrollLoad && list.length < this.pageSize) this.hasMore = false;
          
          if (list.length === 0 && this.currentPage > 1) {
            if (this.isScrollLoad) this.hasMore = false;
            this.currentPage--;
            return;
          }
          
          const newResults = this.responseAdapterFn(list).map((item, index) => {
            item.index = item.index || index + (this.currentPage - 1) * this.pageSize + 1;
            return item;
          });
          
          this.results = (this.isScrollLoad && this.currentPage > 1) 
            ? [...this.results, ...newResults] 
            : newResults;
            
        } else {
          this.results = [];
          this.total = 0;
        }
      } catch (error) { console.error(error); } finally { this.loading = false; }
    },
    refresh() {
      this.currentPage = 1;
      if (this.isScrollLoad) this.hasMore = true;
      this.fetch();
    }
  },
  beforeDestroy() {
    if (this.isScrollLoad) {
      const elTableBody = this.$refs.table && this.$refs.table.$el.querySelector('.el-table__body-wrapper');
      if (elTableBody) elTableBody.removeEventListener('scroll', this.handleScroll);
    }
  }
};
</script>

<style lang="scss" scoped>
.gsd-table { overflow: auto; }
.gsd-table.noPaginated ::v-deep .el-table__body-wrapper { overflow-y: auto; }

/* 恢复浅色大屏特定表格样式 */
::v-deep .el-table th,
::v-deep .el-table tr,
::v-deep .el-table td {
  font-weight: normal;
  background-color: transparent !important;
  color: #000 !important; // 恢复黑字
  border-bottom: none !important;
}

// 斑马纹颜色
::v-deep .el-table__body .el-table__row--striped td {
  background: rgba(226,238,255,0.4) !important;
}

::v-deep .el-table {
  .el-table__header-wrapper th, .el-table__fixed-header-wrapper th {
    background: #D4EAFF !important; // 恢复浅蓝色表头
    color: #071533 !important;
    font-size: 16px;
    font-weight: 400;
  }
  &.el-table--medium .el-table__cell {
    padding: 8px 0;
    border-bottom: 1px solid rgba(53,138,255,0.1);
  }
}
</style>
