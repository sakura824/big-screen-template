<template>
  <div class="gsd-table-page-el-container">
    <div class="page-info">
      共 <span class="highlight">{{ Math.ceil((pageTotal || total) / pageSize) || 0 }}</span> 页 /
      共 <span class="highlight">{{ pageTotal || total || 0 }}</span> 条
    </div>
    <el-pagination
      class="gsd-table-page-el"
      ref="page"
      :small="pageSmall"
      :background="pageBackground"
      :page-size.sync="pagePageSize"
      :total="pageTotal || total"
      :current-page="currentPage"
      :layout="pageLayout"
      :page-sizes="pagePageSizes"
      :disabled="pageDisabled"
      :hide-on-single-page="pageHideOnSinglePage"
      @size-change="pageSizeChange"
      @current-change="pageCurrentChange"
    />
  </div>
</template>

<script>
/**
 * [配置] 动态表格分页器组件
 * 改造说明：规范化类名与样式，提取硬编码的颜色为主题变量。
 */
import elementPageMixin from '../mixins/elementPageMixin';

export default {
  name: 'TablePagination',
  mixins: [elementPageMixin]
};
</script>

<style scoped lang="scss">
.gsd-table-page-el-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 24px;
  background: var(--bg-color-panel, rgba(7, 35, 61, 0.6));
  border-top: 1px solid var(--border-color-base);

  .page-info {
    font-size: 14px;
    color: var(--text-color-primary, #fff);
    
    .highlight {
      color: var(--primary-blue, #0099FF);
      font-weight: bold;
    }
  }

  .gsd-table-page-el {
    margin-top: 0;
  }
}

::v-deep .el-pagination {
  .el-pagination__total, .el-pagination__jump {
    color: var(--text-color-primary, #fff);
  }
  button {
    background: transparent !important;
    color: var(--text-color-primary, #fff) !important;
    &:disabled {
      color: rgba(255, 255, 255, 0.3) !important;
    }
  }
  .el-pager li {
    background: rgba(255, 255, 255, 0.1) !important;
    color: var(--text-color-primary, #fff);
    &.active {
      background: var(--primary-blue, #0099FF) !important;
      color: #fff !important;
    }
  }
}
</style>

