// 自定义内容的组件
export default {
  functional: true,
  props: {
    row: Object,
    render: Function,
    index: Number,
    column: {
      type: Object,
      default: null
    }
  },
  render: (h, { props }) => {
    const params = {
      row: props.row,
      index: props.index,
      column: props.column
    }
    return props.render(h, params)
  }
}
