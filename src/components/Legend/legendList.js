import { MapAPI } from '@/api/map';

// [配置] 标准图例配置字典
export const legendList = [
  {
    icon: "shuiweizhan.png",
    name: "水位监测点",
    checked: false,
    id: 'swz',
    category: 'legend_swz',
    type: 'YS_SWJ_HD',
    fetchData: async function () {
      try {
        const { data } = await MapAPI.getRiverLevel({ bz: this.type });
        return handleSiteData({ points: data, icon: this.icon, unit: 'm' });
      } catch (error) {
        console.error(`获取${this.name}数据失败:`, error);
        return [];
      }
    }
  },
  {
    icon: "yuliangzhan.png",
    name: "雨量监测点",
    checked: false,
    id: 'ylz',
    category: 'legend_ylz',
    type: 'YS_YLJ',
    fetchData: async function () {
      try {
        const { data } = await MapAPI.getRainfallStation();
        return handleRainfallData({ points: data, icon: this.icon, unit: 'mm' });
      } catch (error) {
        console.error(`获取${this.name}数据失败:`, error);
        return [];
      }
    }
  },
  {
    icon: "yilaodian.png",
    name: "异常告警点",
    checked: false,
    id: 'yld',
    category: 'legend_yld',
    columns: [
      { label: '名称', prop: 'mc' },
      { label: '风险等级', prop: 'riskLevel' }
    ],
    fetchData: async function () {
      try {
        const { data } = await MapAPI.getFloodPronePoints({ pageSize: -1 });
        return handleFloodProneData({ points: data.records, icon: this.icon });
      } catch (error) {
        console.error(`获取${this.name}数据失败:`, error);
        return [];
      }
    }
  }
];

export const getLegendList = (ids) => {
  if (!ids || !Array.isArray(ids) || ids.length === 0) return legendList;
  return legendList.filter(item => ids.includes(item.id));
};

// --- 数据清洗适配器 ---

export const handleSiteData = (data) => {
  if (!data.points || data.points.length === 0) return [];
  return data.points.map(val => ({
    id: val.sbbm,
    latlng: [val.latitude, val.longitude],
    icon: data.icon,
    isAlarm: false,
    title: val.jcwz + '-' + val.sbmc,
    component: 'TestDialog',
    pointDialogData: { ...val, unit: data.unit }
  }));
};

export const handleRainfallData = (data) => {
  if (!data.points || data.points.length === 0) return [];
  return data.points.map(val => ({
    id: val.id,
    latlng: [val.lat, val.lon],
    icon: data.icon,
    isAlarm: false,
    title: val.staName + '-雨量站',
    component: 'TestDialog',
    pointDialogData: { ...val, unit: data.unit }
  }));
};

export const handleFloodProneData = (data) => {
  if (!data.points || data.points.length === 0) return [];
  return data.points.map(val => ({
    id: val.id,
    latlng: [val.latitude, val.longitude],
    icon: data.icon,
    isAlarm: val.riskLevel && (val.riskLevel.includes('极高') || val.riskLevel.includes('高')),
    title: val.mc,
    component: 'DetailDialog',
    pointDialogData: { ...val }
  }));
};

export const handlePumpStationData = (data) => {
  if (!data.points || data.points.length === 0) return [];
  return data.points.map(item => {
    const val = item.subList[0];
    return {
      id: val.id,
      latlng: [val.wd, val.jd],
      icon: data.icon,
      isAlarm: false,
      title: val.mc,
      component: 'DetailDialog',
      pointDialogData: { ...val }
    };
  });
};
