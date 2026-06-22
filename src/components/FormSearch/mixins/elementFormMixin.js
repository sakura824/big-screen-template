/**
 * 参考https://element.eleme.cn/#/zh-CN/component/form
 * 顺序和文档顺序一致
 * 属性的可选值与默认值
 * 和事件的参数
 * 和element源码一致
 * 改动：由于场景是在表格页使用，先移除了校验，后期需要再加入
 */
export default {
  props: {
    labelPosition: String,
    labelWidth: {
      type: String,
      default: '80px'
    },
    labelSuffix: {
      type: String,
      default: ''
    },
    hideRequiredAsterisk: {
      type: Boolean,
      default: false
    },
    showMessage: {
      type: Boolean,
      default: true
    },

    inlineMessage: Boolean,
    statusIcon: Boolean,
    validateOnRuleChange: {
      type: Boolean,
      default: true
    },
    size: { type: String, default: 'medium' },
    disabled: Boolean
  },
  methods: {}
}
