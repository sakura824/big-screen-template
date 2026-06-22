/**
 * 布局配置
 * 用户可通过修改此文件自定义大屏布局
 */

export default {
  // 页面布局类型
  // 'fixed' - 固定布局, 'grid' - 栅格布局, 'free' - 自由布局
  layoutType: 'fixed',

  // 固定布局配置
  fixedLayout: {
    // 头部配置
    header: {
      show: true,
      height: '80px',
      background: 'transparent'
    },

    // 左侧面板配置
    leftPanel: {
      show: true,
      width: '420px',
      panels: [
        {
          id: 'panel-1',
          component: 'StatusMonitorPanel',
          title: '状态监控',
          height: 'auto',
          props: {}
        }
      ]
    },

    // 右侧面板配置
    rightPanel: {
      show: true,
      width: '420px',
      panels: [
        {
          id: 'panel-2',
          component: 'ChartPanel',
          title: '数据统计',
          height: 'auto',
          props: {}
        }
      ]
    },

    // 中央地图配置
    centerMap: {
      show: true
    },

    // 底部面板配置
    bottomPanel: {
      show: true,
      height: '200px',
      component: 'TimelineSlider'
    }
  },

  // 栅格布局配置
  gridLayout: {
    // 列数
    cols: 24,
    // 行高
    rowHeight: 40,
    // 组件间距
    margin: [10, 10],
    // 组件列表
    items: [
      {
        i: 'map',
        x: 6,
        y: 0,
        w: 12,
        h: 20,
        component: 'MapContainer'
      },
      {
        i: 'panel-1',
        x: 0,
        y: 0,
        w: 6,
        h: 10,
        component: 'StatusMonitorPanel'
      },
      {
        i: 'panel-2',
        x: 18,
        y: 0,
        w: 6,
        h: 10,
        component: 'ChartPanel'
      }
    ]
  },

  // 自由布局配置
  freeLayout: {
    items: [
      {
        id: 'map',
        component: 'MapContainer',
        position: {
          left: '420px',
          right: '420px',
          top: '80px',
          bottom: '200px'
        }
      },
      {
        id: 'panel-1',
        component: 'StatusMonitorPanel',
        position: {
          left: '20px',
          top: '100px',
          width: '380px',
          height: '400px'
        }
      }
    ]
  },

  // 路由配置
  routes: [
    {
      path: 'panel1',
      name: '实时监控',
      component: 'realTime',
      icon: 'realtime.png',
      enabled: true
    },
    {
      path: 'panel2',
      name: '历史回溯',
      component: 'history',
      icon: 'history.png',
      enabled: true
    }
  ]
}
