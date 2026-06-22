import * as echarts from 'echarts'
import { CylinderSide, CylinderTop, blueCylinder, orangeCylinder, blueLine, greenLine, orangeLine } from '@/utils/cylinderEcahrt'

//雨量
export const options1 = {
    grid: {
        left: '3%',
        right: '3%',
        bottom: '0%',
        containLabel: true,
    },
    legend: {
        textStyle: {
            color: '#fff',
            fontSize: 12
        },
        right: '10',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 2
    },
    tooltip: {
        trigger: 'axis'
    },
    xAxis: {
        type: 'category',
        data: [],
        axisLine: {
            show: true,
            lineStyle: {
                color: 'white'
            }
        },
        axisTick: {
            show: false
        }
    },
    yAxis: [
        {
            type: 'value',
            name: '(mm)',
            nameTextStyle: {
                color: 'white',
                padding: [0, 0, 0, 40]
            },
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'white'
                }
            },
            splitLine: {
                show: false
            }
        },
        {
            type: 'value',
            name: '(%)',
            nameTextStyle: {
                color: 'white',
                padding: [0, 0, 0, 40]
            },
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'white'
                }
            },
            splitLine: {
                show: false
            }
        }
    ],
    series: [
        // 背景
        // {
        //     type: 'bar',
        //     itemStyle: {
        //         color: 'rgba(24, 143, 255, 0.05)'
        //     },
        //     barWidth: 20,
        //     data: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]
        // },
        // 蓝色柱体
        {   
            // ...blueCylinder,
            name: '倒灌致灾雨量线',
            type: 'line',
            itemStyle: {
                color: '#0195F9'
            },
            data: []
        },
        {
            name: '漫溢致灾雨量线',
            type: 'line',
            itemStyle: {
                color: '#00FFFB'
            },
            data: []
        },
        {
            name: '风险相似度',
            type: 'line',
            yAxisIndex: 1,
            itemStyle: {
                color: '#FF9F0A'
            },
            data: []
        },
    ]
}


//水位变化预演
export const options2 = {
    tooltip: {
        trigger: 'axis'
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
    },
    legend: {
        textStyle: {
            color: '#fff',
            fontSize: 12
        },
        right: '10',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 2
    },
    xAxis: {
        type: 'category',
        boundaryGap: false,
        data: [],
        axisLine: {
            lineStyle: {
                color: '#fff'
            }
        }
    },
    yAxis: [
        {
            type: 'value',
            name: '(m)',
            //虚线
            splitLine: {
                lineStyle: {
                    color: '#fff',
                    type: 'dashed'
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#fff',
    
                }
            }
        },
        {
            type: 'value',
            name: '(m³/s)',
            //虚线
            splitLine: {
                lineStyle: {
                    color: '#fff',
                    type: 'dashed'
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#fff',
    
                }
            }
        }
    ],
    series: [
        //警戒线
        // {
        //     name: '警戒水位',
        //     type: 'line',
        //     data: [180, 180, 180, 180, 180, 180],
        //     itemStyle: {
        //         color: 'red'
        //     },
        //     markLine: {
        //         symbol: 'none',    // 去掉箭头
        //         silent: true,      // 禁止交互
        //         label: {
        //             formatter: '警戒水位: 9.5m',
        //             position: 'insideEndTop',  // 将文字放在线的上方
        //             color: 'red',
        //             fontSize: 12,
        //             distance: 8  // 调整文字和线的垂直距离
        //         },
        //         data: [
        //             {
        //                 yAxis: 180,
        //                 lineStyle: {
        //                     color: 'red'
        //                 }
        //             }
        //         ]
        //     }
        // },
        {
            name: '边际水位',
            type: 'line',
            data: [],
            itemStyle: {
                color: '#FDEA6B'
            },
        },
        {
            name: '建议预降',
            type: 'line',
            data: [],
            itemStyle: {
                color: '#0099FF'
            },
        },
        {
            name: '建议流量',
            type: 'line',
            yAxisIndex: 1,
            data: [],
            itemStyle: {
                color: '#FF9F0A'
            },
        },
    ]
}


// P3
export const options3 = {
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
          }
    },
    legend: {
        textStyle: {
            color: '#fff',
            fontSize: 12
        },
        right: '10',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 2
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        containLabel: true
    },
    xAxis: {
        type: 'category',
        data: [],
        axisLine: {
            lineStyle: {
                color: '#fff'
            }
        }
    },
    yAxis: [
        {
            type: 'value',
            name: '(cm)',
            //虚线
            // splitLine: {
            //     lineStyle: {
            //         color: '#fff',
            //         type: 'dashed'
            //     }
            // },
            axisLine: {
                lineStyle: {
                    color: '#fff',
    
                }
            }
        },
        {
            type: 'value',
            name: '(h)',
            axisLine: {
                lineStyle: {
                    color: '#fff',
    
                }
            }
        }
    ],
    series: [
        {
            name: '预计退水时长',
            ...greenLine,
            yAxisIndex: 1,
            data: [],
        },
        {
            name: '积淹水深',
            ...blueCylinder,
            data: []
        }
    ]
}

export const optionslq = {
    // tooltip: {
    //     trigger: 'axis'
    // },
    legend: {
        textStyle: {
            color: '#fff',
            fontSize: 12
        },
        right: '10',
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 2
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        containLabel: true
    },
    xAxis: {
        type: 'category',
        data: [],
        axisLine: {
            lineStyle: {
                color: '#fff'
            }
        }
    },
    yAxis: {
        type: 'value',
        name: '(个)',
        axisLine: {
            lineStyle: {
                color: '#fff',

            }
        }
    },
    series: [
        {
            name: '数量',
            ...blueCylinder,
            data: [],
        },
        // {
        //     name: '预测值',
        //     ...orangeCylinder,
        //     color: '#FFBC53',
        //     data: []
        // }
    ]
}
