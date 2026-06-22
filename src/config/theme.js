/**
 * 主题配置
 * 用户可通过修改此文件自定义大屏主题
 */

export default {
  // 主色调
  colors: {
    primary: '#0099FF',       // 主色
    secondary: '#00D4AA',     // 辅助色
    accent: '#FF9F0A',        // 强调色
    accentCyan: '#11FEFF',    // 青色强调色
    success: '#67C23A',       // 成功
    warning: '#E6A23C',       // 警告
    danger: '#F56C6C',        // 危险
    info: '#909399',          // 信息

    // 文字颜色
    textPrimary: '#333333',
    textSecondary: '#666666',
    textPlaceholder: '#999999',
    textInverse: '#FFFFFF',

    // 背景颜色
    bgPrimary: '#FFFFFF',
    bgSecondary: '#F5F7FA',
    bgDark: '#1A1A1A',
    bgPanel: 'rgba(255, 255, 255, 0.95)',

    // 边框颜色
    border: '#EBEEF5',
    borderLight: '#F2F6FC',
    borderDark: '#DCDFE6'
  },

  // 图表配色
  chartColors: [
    '#0099FF',
    '#00D4AA',
    '#FFC542',
    '#FF6B9D',
    '#9D50BB',
    '#6236FF',
    '#FF9F0A',
    '#00C9C9'
  ],

  // 风险等级配色
  riskLevels: {
    0: { color: '#67C23A', text: '无风险' },
    1: { color: '#188FFF', text: '低风险' },
    2: { color: '#FDEA6B', text: '中等风险' },
    3: { color: '#FF9F0A', text: '高风险' },
    4: { color: '#C70101', text: '极高风险' }
  },

  // 字体配置
  typography: {
    fontFamily: {
      base: '"Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif',
      title: '"DM Serif Display", "Roboto Slab", serif',
      code: '"Source Code Pro", Consolas, Monaco, monospace'
    },
    fontSize: {
      xs: '12px',
      sm: '13px',
      base: '14px',
      lg: '16px',
      xl: '18px',
      '2xl': '20px',
      '3xl': '24px',
      '4xl': '32px'
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.8
    }
  },

  // 间距配置
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '32px'
  },

  // 圆角配置
  borderRadius: {
    none: '0',
    sm: '4px',
    base: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  },

  // 阴影配置
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
    base: '0 4px 12px rgba(0, 0, 0, 0.1)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.15)',
    xl: '0 12px 48px rgba(0, 0, 0, 0.2)'
  },

  // 动画配置
  animation: {
    duration: {
      fast: '150ms',
      base: '300ms',
      slow: '500ms'
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      linear: 'linear'
    }
  },

  // 大屏特殊配置
  screen: {
    // 设计基准
    designWidth: 1920,
    designHeight: 1080,

    // 面板配置
    panel: {
      padding: '15px',
      borderRadius: '8px',
      background: 'rgba(255, 255, 255, 0.95)',
      shadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    },

    // 标题配置
    title: {
      fontSize: '18px',
      fontWeight: 600,
      color: '#333333',
      lineHeight: '1.5'
    }
  }
}
