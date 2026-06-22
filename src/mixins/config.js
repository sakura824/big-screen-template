import * as echarts from 'echarts'
const commonConfig = {
    tooltip: {
        trigger: "axis"
    },
    grid: {
        top: '12%',
        left: '10%',
        right: '4%',
        bottom: '5%',
        containLabel: true
    },
}
//对应大弹窗使用
//易涝点图表配置项
export const floodPointChartConfig = {
    ...commonConfig,
    legend: {
        textStyle: {
            fontSize: 13
        },
        right: '120',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 3
    },
    dataZoom: {
        start: 10,
        end: 100,
        type: 'inside'
    },
    xAxis: {
        type: 'category',
        boundaryGap: true,
        data: [],
        axisLine: {
            show: true,
        },
        axisTick: {
            show: false
        }
    },
    yAxis: [
        {
            type: 'value',
            name: '(cm)',
            axisLine: {
                lineStyle: {
                    color: '#F57900'
                }
            },
            // splitLine: {
            //     show: false
            // }
        },
        {
            type: 'value',
            name: '(min)',
            //虚线
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(27, 164, 73, 1)'
                }
            }
        },
        {
            type: 'value',
            name: '(mm)',
            position: 'left',
            offset: 70,
            axisLine: {
                // lineStyle: {
                //     color: '#3183FF'
                // }
            },
            // splitLine: {
            //     show: false
            // }
        },
        {
            type: 'value',
            name: '(m²)',
            position: 'left',
            offset: 120,
            axisLine: {
                lineStyle: {
                    color: '#FFE500'
                }
            },
            // splitLine: {
            //     show: false
            // }
        }
    ],
    series: [
        {
            name: '积淹水深度',
            type: 'line',
            itemStyle: {
                color: '#F57900'
            },
            yAxisIndex: 0,
            data: [],
        },
        {
            name: '退水时长',
            type: 'bar',
            barWidth: 10,
            yAxisIndex: 1,
            //渐变
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(27, 164, 73, 1)'
                }, {
                    offset: 1,
                    color: 'rgba(27, 164, 73, 0.20)'
                }])
            },
            data: []
        },
        {
            name: '雨强',
            type: 'line',
            yAxisIndex: 2,
            itemStyle: {
                color: '#3183FF'
            },
            data: [],
        },
        {
            name: '积淹水面积',
            type: 'line',
            yAxisIndex: 3,
            itemStyle: {
                color: '#FFE500'
            },
            data: [],
        },
        {
            name: '实测值',
            type: 'line',
            yAxisIndex: 0,
            itemStyle: {
                color: '#7A77FB'
            },
            data: [],
        }
    ]
}


//重点保障对象
export const keyGuaranteeObjectChartConfig = {
    ...commonConfig,
    legend: {
        textStyle: {
            fontSize: 13
        },
        right: '120',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 3
    },
    dataZoom: {
        start: 10,
        end: 100,
        type: 'inside'
    },
    xAxis: {
        type: 'category',
        boundaryGap: true,
        data: [],
        axisLine: {
            show: true,
        },
        axisTick: {
            show: false
        }
    },
    yAxis: [
        {
            type: 'category',
            name: '(cm)',
            axisLine: {
                lineStyle: {
                    color: '#F57900'
                }
            },
            // splitLine: {
            //     show: false
            // }
        },
        {
            type: 'category',
            name: '(min)',
            //虚线
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(27, 164, 73, 1)'
                }
            }
        },
        {
            type: 'category',
            name: '(mm)',
            position: 'left',
            offset: 70,
            axisLine: {
                // lineStyle: {
                //     color: '#3183FF'
                // }
            },
            // splitLine: {
            //     show: false
            // }
        },
        {
            type: 'category',
            name: '(m²)',
            position: 'left',
            offset: 120,
            axisLine: {
                lineStyle: {
                    color: '#FFE500'
                }
            },
            // splitLine: {
            //     show: false
            // }
        }
    ],
    series: [
        {
            name: '积淹水深度',
            type: 'line',
            itemStyle: {
                color: '#F57900'
            },
            yAxisIndex: 0,
            data: [],
        },
        {
            name: '退水时长',
            type: 'bar',
            barWidth: 20,
            yAxisIndex: 1,
            //渐变
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(27, 164, 73, 1)'
                }, {
                    offset: 1,
                    color: 'rgba(27, 164, 73, 0.20)'
                }])
            },
            data: []
        },
        {
            name: '雨强',
            type: 'line',
            yAxisIndex: 2,
            itemStyle: {
                color: '#3183FF'
            },
            data: [],
        },
        {
            name: '积淹水面积',
            type: 'line',
            yAxisIndex: 3,
            itemStyle: {
                color: '#FFE500'
            },
            data: [],
        },
        {
            name: '实测值',
            type: 'line',
            yAxisIndex: 2,
            itemStyle: {
                color: '#7A77FB'
            },
            data: [],
        }
    ]
}


//液位计
export const liquidLevelChartConfig = {
    tooltip: {
        trigger: "axis"
    },
    grid: {
        top: '12%',
        left: '4%',
        right: '4%',
        bottom: '5%',
        containLabel: true
    },
    legend: {
        textStyle: {
            fontSize: 13
        },
        right: '120',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 3
    },
    xAxis: {
        type: 'category',
        boundaryGap: true,
        data: [],
        axisLine: {
            show: true,
        },
        axisTick: {
            show: false
        }
    },
    dataZoom: {
        start: 0,
        end: 100,
        type: 'inside'
    },
    yAxis: [
        {
            type: 'value',
            name: '(m)',
            // axisLine: {
            //     lineStyle: {
            //         color: '#F57900'
            //     }
            // },
        },
        {
            type: 'value',
            name: '(%)',
            // axisLine: {
            //     lineStyle: {
            //         color: '#F57900'
            //     }
            // },
        }
    ],
    series: [
        {
            name: '液位',
            type: 'line',
            yAxisIndex: 0,
            // itemStyle: {
            //     color: '#F57900'
            // },
        },
        {
            name: '实测液位',
            type: 'line',
            yAxisIndex: 0,
            // itemStyle: {
            //     color: '#F57900'
            // },
        },
        {
            name: '液位误差值',
            type: 'line',
            yAxisIndex: 0,
            // itemStyle: {
            //     color: '#F57900'
            // },
        },
        {
            name: '液位预测误差率',
            type: 'line',
            yAxisIndex: 1,
            // itemStyle: {
            //     color: '#F57900'
            // },
        },
        {
            name: '满管度',
            type: 'line',
            yAxisIndex: 1,
            // itemStyle: {
            //     color: '#F57900'
            // },
        },
    ]
}