/**
 * [配置] 地图相关模拟数据源
 * 改造说明：完全匿名化地理信息，并提供标准的图例点位与业务图层数据。
 */

// 1. 图例点位模拟数据 (用于地图 Marker)
export const getLegendPointsMock = (type) => {
  const points = [];
  const baseLat = 32.40;
  const baseLng = 119.44;

  for (let i = 0; i < 5; i++) {
    points.push({
      id: `${type}_${i}`,
      sbbm: `${type}_CODE_${i}`,
      jcwz: `区域A-${i+1}号位`,
      sbmc: `${type === 'swz' ? '水位计' : '监测站'}${i+1}`,
      latitude: baseLat + (Math.random() - 0.5) * 0.05,
      longitude: baseLng + (Math.random() - 0.5) * 0.05,
      bz: type === 'swz' ? 'YS_SWJ_HD' : 'OTHER'
    });
  }
  return { code: 200, data: points };
};

// 2. 业务图层 GeoJSON 模拟数据 (用于网格/边界)
export const getBusinessLayerGeoJSON = (layerId) => {
  const features = [];
  const baseLat = 32.40;
  const baseLng = 119.44;

  if (layerId === 'grid') {
    // 模拟网格
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        features.push({
          type: "Feature",
          properties: { name: `单元格-${i}-${j}`, value: Math.random() * 100 },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [baseLng + i * 0.02, baseLat + j * 0.02],
              [baseLng + (i + 1) * 0.02, baseLat + j * 0.02],
              [baseLng + (i + 1) * 0.02, baseLat + (j + 1) * 0.02],
              [baseLng + i * 0.02, baseLat + (j + 1) * 0.02],
              [baseLng + i * 0.02, baseLat + j * 0.02]
            ]]
          }
        });
      }
    }
  } else if (layerId === 'boundary') {
    // 模拟园区边界
    features.push({
      type: "Feature",
      properties: { name: "XX园区核心区" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [baseLng - 0.01, baseLat - 0.01],
          [baseLng + 0.05, baseLat - 0.01],
          [baseLng + 0.05, baseLat + 0.05],
          [baseLng - 0.01, baseLat + 0.05],
          [baseLng - 0.01, baseLat - 0.01]
        ]]
      }
    });
  } else if (layerId === 'pipelines') {
    // 模拟管网
    features.push({
      type: "Feature",
      properties: { name: "主干管网-01", fullPipeDegree: "60%" },
      geometry: {
        type: "LineString",
        coordinates: [
          [baseLng, baseLat],
          [baseLng + 0.02, baseLat + 0.02],
          [baseLng + 0.04, baseLat + 0.01]
        ]
      }
    });
  }

  return {
    type: "FeatureCollection",
    features: features
  };
};

// [MOCK] 原接口: /psxtJcSsjcLatest/queryLatestJoinInfo
export const getRiverLevelMock = () => getLegendPointsMock('swz');

// [MOCK] 原接口: /spongeCityRainfallStation/latest/list
export const getRainfallStationMock = () => {
  const res = getLegendPointsMock('ylz');
  return {
    code: 200,
    data: res.data.map(p => ({ id: p.id, staName: p.sbmc, lat: p.latitude, lon: p.longitude }))
  };
};

// [MOCK] 原接口: /psxtJsYld/page
export const getFloodPronePointsMock = () => {
  const res = getLegendPointsMock('yld');
  return {
    code: 200,
    data: {
      records: res.data.map(p => ({ id: p.id, mc: p.sbmc, riskLevel: "中风险", latitude: p.latitude, longitude: p.longitude }))
    }
  };
};
