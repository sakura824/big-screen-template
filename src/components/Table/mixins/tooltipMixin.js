import { mapGetters } from 'vuex'

export default {
  data() {
    return {
      tooltipVisible: false,
      tooltipContent: '',
      currentCell: null,
      tooltipStyle: {
        left: '0px',
        top: '0px'
      }
    }
  },

  computed: {
    ...mapGetters(['scale'])
  },

  methods: {
    showTooltip(event, content) {
      if (!content) {
        return;
      }
      
      const cell = event.target.closest('.cell-content');

      // 检查文本是否溢出
      const isTextOverflow = cell.scrollWidth > cell.clientWidth;
      
      if (!isTextOverflow) {
        return;
      }
      
      const rect = cell.getBoundingClientRect();
      const scale = this.scale
      
      // 设置初始值
      this.tooltipContent = content;
      this.tooltipVisible = true;
      this.currentCell = cell.dataset.cellId;
      
      // 计算位置
      const adjustedLeft = rect.left / scale + (rect.width / (2 * scale));
      const adjustedTop = rect.top / scale - (10 / scale);
      
      // 直接设置基础样式
      this.tooltipStyle = {
        left: `${adjustedLeft}px`,
        top: `${adjustedTop}px`,
        transform: 'translate(-50%, -100%)',
        opacity: '1',
        visibility: 'visible'
      };
      
    },

    hideTooltip() {
      this.tooltipVisible = false;
      this.tooltipContent = '';
      this.currentCell = null;
    }
  }
} 