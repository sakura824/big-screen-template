/**
 * [配置] 模拟推送频率 (单位: ms)
 * 用于替代原 WebSocket 的实时推送逻辑
 */
export const MOCK_PUSH_INTERVAL = 5000;

// [MOCK] 原接口: /api/realTimeMonitorNextTwoHours
export const getWaterloggingPointsMock = () => {
  return {
    code: 200,
    msg: "success",
    data: [
      { id: "P01", name: "XX园区-A出口", waterDepth: (Math.random() * 30).toFixed(1), riskLevel: 4, region: "区域A" },
      { id: "P02", name: "XX园区-B北路", waterDepth: (Math.random() * 50 + 20).toFixed(1), riskLevel: 2, region: "区域A" },
      { id: "P03", name: "数据中心-正门", waterDepth: (Math.random() * 15).toFixed(1), riskLevel: 3, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },
      { id: "P04", name: "核心机房-后侧", waterDepth: (Math.random() * 10).toFixed(1), riskLevel: 4, region: "区域B" },


    ]
  };
};

// [MOCK] 原接口: /floodForecastBasinRainfall/queryWithAreaDetails
export const getFullTimeSeriesMock = () => {
  const series = [];
  const startTime = new Date();
  
  for (let i = 0; i < 24; i++) {
    const timePoint = new Date(startTime.getTime() + i * 3600000);
    const timeStr = timePoint.toISOString().slice(0, 16).replace('T', ' ');
    const rainfall = (Math.random() * 40).toFixed(1);
    const historicalWaterloggingPointRiskLevels = (Math.random() * 30).toFixed(1);
    series.push({
      time: timeStr,
      timeSlice: timeStr,
      rainfall,
      avgForecastPrecipitation: (Math.random() * 40).toFixed(1),
      historicalWaterloggingPointRiskLevels,
      text: `雨量:${rainfall} mm,水深${historicalWaterloggingPointRiskLevels} mm`,
      stats: {
        extremeCount: Math.floor(Math.random() * 5),
        highCount: Math.floor(Math.random() * 10),
        mediumCount: Math.floor(Math.random() * 15),
        lowCount: Math.floor(Math.random() * 20)
      },
      deviceDataList: [
        { deviceCode: "SW_001", deviceName: "XX园区-01水位站", value: (Math.random() * 5 + 2).toFixed(2) },
        { deviceCode: "SW_002", deviceName: "数据中心-02水位站", value: (Math.random() * 4 + 1).toFixed(2) }
      ],
      historicalWaterloggingPoints: [
        { latitude: 32.40, longitude: 119.44, waterDepth: (Math.random() * 60).toFixed(1) },
        { latitude: 32.41, longitude: 119.45, waterDepth: (Math.random() * 40).toFixed(1) }
      ]
    });
  }
  
  return {
    code: 200,
    data: {
      datas: series,
      averageTotalRainfall: 142.5,
      moment: "2026-06-11 10:00"
    }
  };
};

// [MOCK] 原接口: /pointGrid/typhoon
export const getTyphoonMock = () => {
  return {
    code: 200,
    data: [
      {
        id: "202601",
        name: "台风XX",
        enname: "TYPHOON_A",
        forecast: [
          { timeStr: "2026-06-11 08:00", latitude: 20.5, longitude: 125.4, pressure: 980, speed: 35, strong: "台风" },
          { timeStr: "2026-06-11 14:00", latitude: 22.1, longitude: 123.2, pressure: 975, speed: 40, strong: "强台风" }
        ]
      }
    ]
  };
};

// [MOCK] 历史事件列表
export const getHistoryEventsMock = () => {
  return {
    code: 200,
    data: [
      {
        id: "H001",
        name: "2023年7月暴雨事件",
        startTime: "2023-07-20 08:00",
        endTime: "2023-07-21 02:00",
        rainDuration: 18,
        totalRainfall: 156.8,
        maxWaterDepth: 45.2,
        affectedAreas: "区域A, 区域B",
        type: 1  // 1=历史事件
      },
      {
        id: "H002",
        name: "2024年6月梅雨季强降雨",
        startTime: "2024-06-15 06:00",
        endTime: "2024-06-16 10:00",
        rainDuration: 28,
        totalRainfall: 223.5,
        maxWaterDepth: 62.3,
        affectedAreas: "区域A",
        type: 1
      },
      {
        id: "H003",
        name: "2024年9月台风XX外围降雨",
        startTime: "2024-09-10 14:00",
        endTime: "2024-09-11 20:00",
        rainDuration: 30,
        totalRainfall: 198.7,
        maxWaterDepth: 51.8,
        affectedAreas: "区域B",
        type: 1
      }
    ]
  };
};

// [MOCK] 设计参数列表
export const getDesignParametersMock = () => {
  return {
    code: 200,
    data: [
      {
        id: "D001",
        name: "50年一遇暴雨",
        startTime: "2026-01-01 00:00",
        endTime: "2026-01-01 24:00",
        rainDuration: 24,
        totalRainfall: 250.0,
        maxWaterDepth: 70.0,
        affectedAreas: "全区域",
        type: 2  // 2=设计参数
      },
      {
        id: "D002",
        name: "100年一遇暴雨",
        startTime: "2026-01-01 00:00",
        endTime: "2026-01-02 00:00",
        rainDuration: 48,
        totalRainfall: 350.0,
        maxWaterDepth: 95.0,
        affectedAreas: "全区域",
        type: 2
      },
      {
        id: "D003",
        name: "设计暴雨方案-短历时强降雨",
        startTime: "2026-01-01 00:00",
        endTime: "2026-01-01 06:00",
        rainDuration: 6,
        totalRainfall: 180.0,
        maxWaterDepth: 55.0,
        affectedAreas: "区域A",
        type: 2
      }
    ]
  };
};

// [MOCK] 获取指定历史事件的时间序列数据
export const getHistoryTimeSeriesMock = (eventId) => {
  const series = [];
  const startTime = new Date("2023-07-20 08:00");

  // 根据事件ID生成不同的时间范围
  const duration = eventId === "H001" ? 18 : eventId === "H002" ? 28 : 30;

  for (let i = 0; i < duration; i++) {
    const timePoint = new Date(startTime.getTime() + i * 3600000);
    const timeStr = timePoint.toISOString().slice(0, 16).replace('T', ' ');
    const rainfall = (Math.random() * 50 + 10).toFixed(1);
    const waterDepth = (Math.random() * 40 + 10).toFixed(1);

    series.push({
      time: timeStr,
      timeSlice: timeStr,
      rainfall,
      avgForecastPrecipitation: rainfall,
      historicalWaterloggingPointRiskLevels: waterDepth,
      text: `雨量:${rainfall} mm,水深${waterDepth} mm`,
      stats: {
        extremeCount: Math.floor(Math.random() * 5),
        highCount: Math.floor(Math.random() * 10),
        mediumCount: Math.floor(Math.random() * 15),
        lowCount: Math.floor(Math.random() * 20)
      },
      deviceDataList: [
        { deviceCode: "SW_001", deviceName: "XX园区-01水位站", value: (Math.random() * 5 + 2).toFixed(2) },
        { deviceCode: "SW_002", deviceName: "数据中心-02水位站", value: (Math.random() * 4 + 1).toFixed(2) }
      ],
      historicalWaterloggingPoints: [
        { latitude: 32.40, longitude: 119.44, waterDepth: (Math.random() * 60).toFixed(1), name: "积淹点A" },
        { latitude: 32.41, longitude: 119.45, waterDepth: (Math.random() * 40).toFixed(1), name: "积淹点B" },
        { latitude: 32.39, longitude: 119.43, waterDepth: (Math.random() * 30).toFixed(1), name: "积淹点C" }
      ]
    });
  }

  return {
    code: 200,
    data: {
      datas: series,
      averageTotalRainfall: 156.8,
      moment: series[0].time
    }
  };
};
