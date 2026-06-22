import * as echarts from 'echarts'
export const tableColumns = [
  { label: '序号', prop: 'index' },
  { label: '易涝点名称', prop: 'accessDate', tooltip: true, },
  { label: '积淹水深(m)', prop: 'describe1', tooltip: true, },
  { label: '积淹面积(m²)', prop: 'describe2', tooltip: true, },
  { label: '区划', prop: 'describe3', tooltip: true, },
  { label: '时间', prop: 'describe4', tooltip: true, },
]

export const echartOptions = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'line'
    },
    confine: true,
    formatter: function (params) {
      // 获取警戒线数据（第一个series）
      const warningLineData = params.find(item => item.seriesName === '警戒水位');
      const warningValue = warningLineData ? warningLineData.value : 0;
      // 过滤掉警戒线数据，只保留有方案名称的数据
      const filteredParams = params.filter(item => item.seriesName && item.seriesName !== '');
      
      if (filteredParams.length === 0) return '';
      
      let html = `<div style="padding: 3px 6px;">
              <div style="margin-bottom: 8px;font-size:13px;color:#fff;">${filteredParams[0].axisValue}</div>`;
      
      // 显示警戒水位信息
      html += `<div style="display:flex;align-items:center;margin-bottom:8px;min-width:260px;">
                <div style="min-width:60px;display:flex;align-items:center;margin-right:10px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background-color:red;margin-right:4px;"></span>
                  <span style="font-size:12px;color:#fff;">警戒水位</span>
                </div>
                <div style="display:flex;align-items:center;flex:1;">
                  <span style="font-size:12px;color:#fff;font-weight:bold;margin-right:15px;">${warningValue}m</span>
                </div>
              </div>`;

      // 创建一个对象来存储每个方案的数据
      const schemeData = {};
      
      // 遍历过滤后的参数，按方案名称分组
      filteredParams.forEach(item => {
        const name = item.seriesName;
        if (!schemeData[name]) {
          schemeData[name] = { name: name };
        }
        
        // 判断是水位还是排水量
        if (item.seriesIndex % 2 === 1) { // 水位
          schemeData[name].waterLevel = item.value;
          schemeData[name].waterColor = item.color;
        } else if (item.seriesIndex % 2 === 0 && item.seriesIndex > 0) { // 排水量
          schemeData[name].drainageAmount = item.value;
          schemeData[name].drainageColor = item.color;
        }
      });
      
      // 从实际数据中获取方案名称
      Object.entries(schemeData).forEach(([name, scheme]) => {
        // 确保水位和排水量都存在
        if (scheme.waterLevel !== undefined && scheme.drainageAmount !== undefined) {
          // 检查是否超过警戒水位
          const warningHtml = scheme.waterLevel > warningValue ? 
            `<span style="color:#ff4d4f;margin-left:3px;">(超警戒)</span>` : '';
          
          html += `<div style="display:flex;align-items:center;margin-top:4px;min-width:260px;">
                    <div style="min-width:60px;display:flex;align-items:center;margin-right:10px;">
                      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${scheme.waterColor};margin-right:4px;"></span>
                      <span style="font-size:12px;color:#fff;">${scheme.name}</span>
                    </div>
                    <div style="display:flex;align-items:center;flex:1;">
                      <span style="font-size:12px;color:#fff;margin-right:5px;">水位:</span>
                      <span style="font-size:12px;color:#fff;font-weight:bold;margin-right:15px;">${scheme.waterLevel}m${warningHtml}</span>
                      <span style="font-size:12px;color:#fff;margin-right:5px;">排水量:</span>
                      <span style="font-size:12px;color:#fff;font-weight:bold;">${scheme.drainageAmount}m³/s</span>
                    </div>
                  </div>`;
        }
      });

      html += '</div>';
      return html;
    },
    className: 'echarts-tooltip-custom',
    extraCssText: `
          background: linear-gradient(180deg, rgba(0,70,137,0.251) 0%, #003050 100%) !important;
          box-shadow: inset 0px 4px 10px 0px #0099FF !important;
          border-radius: 4px !important;
          border: none !important;
          min-width: 280px !important;
      `,
    textStyle: {
      color: '#fff'
    }
  },
  legend: {
    textStyle: {
      color: '#fff',
      fontSize: 12
    },
    right: '8%',
    icon: 'rect',
    itemWidth: 15,
    itemHeight: 2
  },
  dataZoom: {
    type: 'inside',
    start: 0,
    end: 50
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月', '1月', '2月', '3月', '4月', '5月', '6月'],
    axisLine: {
      lineStyle: {
        color: '#fff'
      }
    }
  },
  yAxis: [
    {
      type: 'value',
      name: '水位(m)',
      position: 'left',
      axisLine: {
        lineStyle: {
          color: '#fff'
        }
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: 'rgba(255,255,255,0.2)'
        }
      }
    },
    {
      type: 'value',
      name: '排水量(m³/s)',
      position: 'right',
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 255, 94, 1)'
        }
      },
      splitLine: {
        show: false
      }
    }
  ],
  series: [
    //警戒线
    {
      name: '警戒水位',
      type: 'line',
      data: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      itemStyle: {
          color: 'red'
      },
      markLine: {
          symbol: 'none',    // 去掉箭头
          silent: true,      // 禁止交互
          label: {
              formatter: '警戒水位: 4m',
              position: 'insideEndTop',  // 将文字放在线的上方
              color: 'red',
              fontSize: 12,
              distance: 8  // 调整文字和线的垂直距离
          },
          data: [
              {
                  yAxis: 4,
                  lineStyle: {
                      color: 'red'
                  }
              }
          ]
      }
    },
    // 当前-水位
    {
      name: '当前',
      type: 'line',
      yAxisIndex: 0,
      data: [2.8, 2.6, 3.2, 4.5, 5.7, 6.2, 5.8, 5.3, 4.7, 3.5, 3.0, 2.7],
      itemStyle: {
        color: '#0085FF'
      },
      smooth: true
    },
    // 当前-排水量
    {
      name: '当前',
      type: 'line',
      yAxisIndex: 1,
      data: [12.5, 11.8, 15.6, 22.4, 28.5, 32.1, 30.2, 27.5, 24.3, 18.2, 14.5, 12.8],
      itemStyle: {
        color: '#0085FF'
      },
      lineStyle: {
        type: 'dashed'
      },
      smooth: true
    },
    // 最大-水位 (历史最高水位)
    {
      name: '最大',
      type: 'line',
      yAxisIndex: 0,
      data: [3.2, 3.0, 3.8, 5.2, 6.8, 7.5, 7.0, 6.4, 5.5, 4.2, 3.7, 3.3],
      itemStyle: {
        color: '#FE9F0A'
      },
      smooth: true
    },
    // 最大-排水量
    {
      name: '最大',
      type: 'line',
      yAxisIndex: 1,
      data: [15.5, 14.3, 19.2, 27.6, 36.4, 40.8, 38.5, 34.7, 30.2, 22.5, 18.6, 16.2],
      itemStyle: {
        color: '#FE9F0A'
      },
      lineStyle: {
        type: 'dashed'
      },
      smooth: true
    },
    // 最优-水位
    {
      name: '最优',
      type: 'line',
      yAxisIndex: 0,
      data: [2.1, 2.0, 2.3, 3.1, 3.8, 4.2, 3.9, 3.5, 3.1, 2.6, 2.2, 2.0],
      itemStyle: {
        color: '#25EFEA'
      },
      smooth: true
    },
    // 最优-排水量
    {
      name: '最优',
      type: 'line',
      yAxisIndex: 1,
      data: [21.5, 20.3, 25.6, 35.2, 46.8, 52.5, 48.6, 42.3, 35.8, 28.4, 23.5, 20.8],
      itemStyle: {
        color: '#25EFEA'
      },
      lineStyle: {
        type: 'dashed'
      },
      smooth: true
    },
    // 方案一-水位
    {
      name: '方案一',
      type: 'line',
      yAxisIndex: 0,
      data: [2.3, 2.2, 2.6, 3.6, 4.5, 5.0, 4.6, 4.1, 3.6, 2.9, 2.5, 2.3],
      itemStyle: {
        color: '#FFE200'
      },
      smooth: true
    },
    // 方案一-排水量
    {
      name: '方案一',
      type: 'line',
      yAxisIndex: 1,
      data: [18.3, 17.5, 22.4, 31.6, 42.5, 47.2, 43.8, 38.5, 32.4, 24.7, 20.3, 18.1],
      itemStyle: {
        color: '#FFE200'
      },
      lineStyle: {
        type: 'dashed'
      },
      smooth: true
    },
    // 方案二-水位
    {
      name: '方案二',
      type: 'line',
      yAxisIndex: 0,
      data: [2.4, 2.3, 2.8, 3.8, 4.8, 5.3, 4.9, 4.4, 3.8, 3.1, 2.6, 2.4],
      itemStyle: {
        color: '#00CAFF'
      },
      smooth: true
    },
    // 方案二-排水量
    {
      name: '方案二',
      type: 'line',
      yAxisIndex: 1,
      data: [17.2, 16.4, 20.8, 29.5, 39.7, 44.3, 41.2, 36.3, 30.5, 23.1, 19.2, 17.0],
      itemStyle: {
        color: '#00CAFF'
      },
      lineStyle: {
        type: 'dashed'
      },
      smooth: true
    }
  ]
}