//风险等级颜色
export const gradeColor = {
    0: {
        color: '#fff',
        text: '无',
        threshold: 0
    },
    1: {
        color: '#188FFF',
        text: '低风险',
        threshold: 27
    },
    2: {
        color: '#FDEA6B',
        text: '中等风险',
        threshold: 40
    },
    3: {
        color: '#FF9F0A',
        text: '高风险',
        threshold: 60
    },
    4: {
        color: '#C70101',
        text: '极高风险',
        threshold: Infinity
    }
}


//中文对应英文图片 - 支持模糊匹配的映射对象
export const riskLevelMap = new Proxy({
    null: 'blue',
    '无风险': 'blue',
    '低风险': 'blue',
    '中等风险': 'yellow',
    '高风险': 'orange',
    '极高风险': 'red'
}, {
    get(target, prop) {
        if (prop in target) {
            return target[prop];
        }
        // 如果没有直接匹配
        if (prop && typeof prop === 'string') {
            const text = String(prop);
            if (text.includes('极高')) return 'red';
            if (text.includes('高')) return 'orange';
            if (text.includes('中')) return 'yellow';
            if (text.includes('低')) return 'blue';
        }
        // 默认返回蓝色（无风险或未识别）
        return 'blue';
    }
});


//积水深度配置
export const water_depth = [
    {
        color: '#3183FF',
        text: '<16',
        threshold: 16
    },
    {
        color: '#FFDE00',
        text: '16-20',
        threshold: 20
    },
    {
        color: '#FF9F0A',
        text: '20-30',
        threshold: 30
    },
    {
        color: '#CA1C1C',
        text: '>30',
        threshold: Infinity
    }
]

// 根据积水深度数值获取对应的配置项
export const getWaterDepthConfig = (depth) => {
    return water_depth.find(item => depth < item.threshold) || water_depth[water_depth.length - 1];
} 