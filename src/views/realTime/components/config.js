import * as echarts from 'echarts'
import { CylinderSide, CylinderTop, blueCylinder, orangeCylinder, blueLine, greenLine, orangeLine } from '@/utils/cylinderEcahrt'

// 注册图形
echarts.graphic.registerShape("CylinderSide", CylinderSide);
echarts.graphic.registerShape("CylinderTop", CylinderTop);


export const options1 = {
    tooltip: {
        trigger: "axis"
    },
    grid: {
        top: '12%',
        left: '3%',
        right: '4%',
        bottom: '5%',
        containLabel: true
    },
    legend: {
        textStyle: {
            fontSize: 13
        },
        right: '80',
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
        boundaryGap: false,
        data: [],
    },
    yAxis: [
        {
            type: 'value',
            name: '(m)',
            nameTextStyle: {
                padding: [0, 0, 0, 0]
            },
            axisLine: {
                show: true,
            },
            splitLine: {
                show: false
            }
        },
        {
            type: 'value',
            name: '(m³/s)',
            //虚线
            splitLine: {
                lineStyle: {
                    type: 'dashed'
                }
            },
        },

    ],
    series: [
        {
            name: '建议流量',
            type: 'line',
            ...orangeLine,
            yAxisIndex: 1,
            data: [],
        },
        {   
            name: '建议预降',
            type: 'line',
            yAxisIndex: 0,
            itemStyle: {
                color: '#62D6E5'
            },
            data: []
        },
        {
            name: '边际水位',
            type: 'line',
            yAxisIndex: 0,
            itemStyle: {
                color: '#49C552'
            },
            data: []
        },
    ]
}

export const options4 = {
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        formatter: function (params) {
            let result = params[0].name + '<br/>';
            params.forEach(function (item) {
                const unit = item.seriesName === '积淹水深' ? 'cm' : 'min';
                result += item.marker + item.seriesName + ': ' + item.value + unit + '<br/>';
            });
            return result;
        }
    },
    grid: {
        top: '12%',
        left: '8%',
        right: '8%',
        bottom: '10%',
        containLabel: true
    },
    dataZoom: {
        start: 10,
        end: 100,
        type: 'inside'
    },
    legend: {
        data: ['积淹水深', '预计退水时长'],
        textStyle: {
            fontSize: 12,
            color: '#333'
        },
        icon: 'rect',
        itemWidth: 15,
        itemHeight: 3
    },
    xAxis: {
        type: 'category',
        data: [], // 将通过数据动态设置
        axisLabel: {
            color: '#666',
            fontSize: 11
        },
        axisLine: {
            lineStyle: {
                color: '#ddd'
            }
        }
    },
    yAxis: [
        {
            type: 'value',
            name: 'cm',
            axisLabel: {
                color: '#666',
                fontSize: 11
            },
        },
        {
            type: 'value',
            name: 'min',
            splitLine: {
                show: false
            }
        }
    ],
    series: [
        {
            name: '积淹水深',
            type: 'bar',
            yAxisIndex: 0,
            barWidth: '25%',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0.05, color: '#27A9FF' },
                    { offset: 0.51, color: 'rgba(39,169,255,0.6)' },
                    { offset: 1, color: 'rgba(39,169,255,0.1)' }
                ]),
                borderRadius: [2, 2, 0, 0]
            },
            emphasis: {
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0.05, color: '#27A9FF' },
                        { offset: 0.51, color: 'rgba(39,169,255,0.8)' },
                        { offset: 1, color: 'rgba(39,169,255,0.3)' }
                    ])
                }
            },
            data: [] // 将通过数据动态设置
        },
        {
            name: '预计退水时长',
            type: 'line',
            yAxisIndex: 1,
            barWidth: '25%',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0.09, color: '#FF9F0A' },
                    { offset: 0.51, color: 'rgba(255,159,10,0.6)' },
                    { offset: 1, color: 'rgba(255,159,10,0.1)' }
                ]),
                borderRadius: [2, 2, 0, 0]
            },
            emphasis: {
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0.09, color: '#FF9F0A' },
                        { offset: 0.51, color: 'rgba(255,159,10,0.8)' },
                        { offset: 1, color: 'rgba(255,159,10,0.3)' }
                    ])
                }
            },
            data: [] // 将通过数据动态设置
        }
    ]
}


export const options11 = {
    tooltip: {
        trigger: "axis"
    },
    grid: {
        top: '12%',
        left: '3%',
        right: '4%',
        bottom: '5%',
        containLabel: true
    },
    legend: {
        textStyle: {
            fontSize: 13
        },
        right: '80',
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
        boundaryGap: false,
        data: [],
    },
    yAxis: [
        {
            type: 'value',
            name: '(m)',
            nameTextStyle: {
                padding: [0, 0, 0, 0]
            },
            axisLine: {
                show: true,
            },
            splitLine: {
                show: false
            }
        },

    ],
    series: [
        {
            name: '预报水位',
            type: 'line',
            ...orangeLine,
            data: [],
        },
        // {   
        //     name: '警戒值',
        //     type: 'line',
        //     itemStyle: {
        //         color: '#62D6E5'
        //     },
        //     data: []
        // },
    ]
}