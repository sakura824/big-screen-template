/**
 * 参考https://element.eleme.cn/#/zh-CN/component/pagination
 * 顺序和文档顺序一致，但都加上page前缀，和table的属性和事件区分开
 * 属性的可选值与默认值
 * 和事件的参数
 * 和element源码一致
 */
export default {
  props: {
    pageSmall: Boolean,
    pageBackground: {
      type: Boolean,
      default: true
    },
    pagePageSize: {
      type: Number,
      default: 15
    },
    pageTotal: Number,
    pagePageCount: Number,
    pagePagerCount: {
      type: Number,
      default: 5
    },
    pageCurrentPage: {
      type: Number,
      default: 1
    },
    pageLayout: {
      default: 'prev, pager, next, jumper, ->'
    },
    pagePageSizes: {
      type: Array,
      default() {
        return [15, 30, 45, 60, 80, 100]
      }
    },
    pagePopperClass: String,
    pagePrevText: String,
    pageNextText: String,
    pageDisabled: Boolean,
    pageHideOnSinglePage: Boolean
  },
  methods: {
    pageSizeChange(pageSize) {
      this.pageSize = pageSize
      this.$emit('page-size-change', pageSize)
      this.$emit('update:pagePageSize', pageSize)
      this.fetch()
    },
    pageCurrentChange(currentPage) {
      this.currentPage = currentPage
      this.$emit('page-current-change', currentPage)
      this.$emit('update:pageCurrentPage', currentPage)
      this.$nextTick(() => {
        if (this.$refs.table && this.$refs.table.bodyWrapper) {
          // 滚动到顶部并添加过渡效果
          this.$refs.table.bodyWrapper.scroll({
            top: 0,
            behavior: 'smooth'
          })
        }
      })
      this.fetch()
    },
    pagePrevClick(currentPage) {
      this.$emit('page-prev-click', currentPage)
    },
    pageNextClick(currentPage) {
      this.$emit('page-next-click', currentPage)
    }
  }
}
