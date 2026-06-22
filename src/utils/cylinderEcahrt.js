import * as echarts from 'echarts'

// 定义圆柱体侧面
const CylinderSide = echarts.graphic.extendShape({
    shape: {
        x: 0,
        y: 0,
    },
    buildPath: function (ctx, shape) {
        const xAxisPoint = shape.xAxisPoint;
        const radius = 10;  // 改小这个值会让柱子变细，改大会让柱子变粗

        // 绘制左边曲线
        ctx.moveTo(shape.x - radius, shape.y);
        ctx.bezierCurveTo(
            shape.x - radius, shape.y,
            shape.x - radius, xAxisPoint[1],
            shape.x - radius, xAxisPoint[1]
        );

        // 绘制右边曲线
        ctx.lineTo(shape.x + radius, xAxisPoint[1]);
        ctx.bezierCurveTo(
            shape.x + radius, xAxisPoint[1],
            shape.x + radius, shape.y,
            shape.x + radius, shape.y
        );

        ctx.closePath();
    }
});

// 定义圆柱体顶面
const CylinderTop = echarts.graphic.extendShape({
    shape: {
        x: 0,
        y: 0,
    },
    buildPath: function (ctx, shape) {
        const radius = 10;  // 需要和侧面的radius保持一致
        const radiusY = radius * 0.5;

        // 手动绘制椭圆
        const step = Math.PI / 180;   // 以1度为步进
        ctx.moveTo(shape.x + radius, shape.y);

        for (let angle = 0; angle <= Math.PI * 2; angle += step) {
            const x = shape.x + radius * Math.cos(angle);
            const y = shape.y + radiusY * Math.sin(angle);
            ctx.lineTo(x, y);
        }

        ctx.closePath();
    }
});

// 注册图形
echarts.graphic.registerShape("CylinderSide", CylinderSide);
echarts.graphic.registerShape("CylinderTop", CylinderTop);


//蓝色柱状体
const blueCylinder = {
    type: 'custom',
    renderItem: (params, api) => {
        if (!api || !api.coord) return null; // [防御] 解决 nextTick 阶段坐标系未初始化的问题
        const location = api.coord([api.value(0), api.value(1)]);
        if (!location) return null;
        
        const value = api.value(1);
        const categoryWidth = api.size ? api.size([1, 0])[0] : 0; 
        const offset = 0; 
        return {
            type: 'group',
            children: [{
                type: 'CylinderSide',
                shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0] + offset,  
                    y: location[1],
                    xAxisPoint: api.coord([api.value(0), 0])
                },
                style: {
                    fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: 'rgba(133, 196, 255, 1)'
                    }, {
                        offset: 0.5,
                        color: 'rgba(24, 143, 255, 1)'
                    }, {
                        offset: 1,
                        color: 'rgba(24, 143, 255, 0.30)'
                    }])
                }
            }, {
                type: 'CylinderTop',
                shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0] + offset,  
                    y: location[1],
                    xAxisPoint: api.coord([api.value(0), 0])
                },
                style: {
                    fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: 'rgba(133, 196, 255, 1)'
                    }, {
                        offset: 0.5,
                        color: 'rgba(24, 143, 255, 1)'
                    }, {
                        offset: 1,
                        color: 'rgba(24, 143, 255, 0.30)'
                    }])
                }
            }, {
                type: 'text',
                style: {
                    text: value.toString(),
                    textAlign: 'center',
                    textVerticalAlign: 'bottom',
                    fontSize: 14,
                    fill: '#fff',
                    x: location[0] + offset,  
                    y: location[1] - 10
                }
            }]
        };
    },
}

//橙色柱状体
const orangeCylinder = {
    type: 'custom',
    renderItem: (params, api) => {
        if (!api || !api.coord) return null; // [防御]
        const location = api.coord([api.value(0), api.value(1)]);
        if (!location) return null;

        const value = api.value(1);
        const categoryWidth = api.size ? api.size([1, 0])[0] : 0;
        const offset = categoryWidth / 4;  
        
        return {
            type: 'group',
            children: [{
                type: 'CylinderSide',
                shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0] + offset,  
                    y: location[1],
                    xAxisPoint: api.coord([api.value(0), 0])
                },
                style: {
                    fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: 'rgba(255, 222, 172, 1)'
                    }, {
                        offset: 0.5,
                        color: 'rgba(255, 159, 10, 1)'
                    }, {
                        offset: 1,
                        color: 'rgba(255, 159, 10, 0.30)'
                    }])
                }
            }, {
                type: 'CylinderTop',
                shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0] + offset,  
                    y: location[1],
                    xAxisPoint: api.coord([api.value(0), 0])
                },
                style: {
                    fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: 'rgba(255, 222, 172, 1)'
                    }, {
                        offset: 0.5,
                        color: 'rgba(255, 159, 10, 1)'
                    }, {
                        offset: 1,
                        color: 'rgba(255, 159, 10, 0.30)'
                    }])
                }
            }, {
                type: 'text',
                style: {
                    text: value.toString(),
                    textAlign: 'center',
                    textVerticalAlign: 'bottom',
                    fontSize: 14,
                    fill: '#fff',
                    x: location[0] + offset,  
                    y: location[1] - 10
                }
            }]
        };
    },
}

//蓝色渐变线
const blueLine = {
    type: 'line',
    itemStyle: {
        color: '#0099FF'
    },
    areaStyle: {
        color: {
            type: "linear",
            x: 0,
            x2: 0,
            y: 0,
            y2: 1,
            colorStops: [
                {
                    offset: 0,
                    color: "rgba(0, 153, 255, 0.3)",
                },
                {
                    offset: 1,
                    color: "rgba(0, 153, 255, 0)",
                },
            ],
        },
    }
}

//亮绿色渐变线
const greenLine = {
    type: 'line',
    itemStyle: {
        color: '#36EEE4'
    },
    areaStyle: {
        color: {
            type: "linear",
            x: 0,
            x2: 0,
            y: 0,
            y2: 1,
            colorStops: [
                {
                    offset: 0,
                    color: "rgba(39, 255, 248, 0.3)",
                },
                {
                    offset: 1,
                    color: "rgba(39, 255, 248, 0)",
                },
            ],
        },
    }
}

//橙色渐变线
const orangeLine = {
    type: 'line',
    itemStyle: {
        color: '#FF9F0A'
    },
    areaStyle: {
        color: {
            type: "linear",
            x: 0,
            x2: 0,
            y: 0,
            y2: 1,
            colorStops: [
                {
                    offset: 0,
                    color: "rgba(255, 159, 10, 0.3)",
                },
                {
                    offset: 1,
                    color: "rgba(255, 159, 10, 0)",
                },
            ],
        },
    },
}

// 导出图形组件
export { 
    CylinderSide, 
    CylinderTop,
    blueCylinder,
    orangeCylinder,
    blueLine,
    greenLine,
    orangeLine
};