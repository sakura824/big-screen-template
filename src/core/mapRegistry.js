/**
 * [架构] 地图图层注册表 (MapRegistry)
 * 职责：集中管理所有可拔插地图业务图层的元数据与数据加载策略。
 * 改造：支持从配置文件动态加载监测点类型
 */
import { MapAPI } from '@/api/map';
import { getConfig } from '@/config';

// 数据清洗适配器 (从原 legendList.js 迁移)
const DataAdapters = {
  formatSiteData: (data, config) => {
    if (!data || data.length === 0) return [];
    return data.map(val => ({
      id: val.sbbm,
      latlng: [val.latitude, val.longitude],
      icon: config.icon,
      isAlarm: false,
      title: `${val.jcwz}-${val.sbmc}`,
      component: 'TestDialog',
      pointDialogData: { ...val, unit: 'm' }
    }));
  },
  formatRainfallData: (data, config) => {
    if (!data || data.length === 0) return [];
    return data.map(val => ({
      id: val.id,
      latlng: [val.lat, val.lon],
      icon: config.icon,
      isAlarm: false,
      title: `${val.staName}-雨量站`,
      component: 'TestDialog',
      pointDialogData: { ...val, unit: 'mm' }
    }));
  },
  formatFloodProneData: (data, config) => {
    if (!data || data.length === 0) return [];
    return data.map(val => ({
      id: val.id,
      latlng: [val.latitude, val.longitude],
      icon: config.icon,
      isAlarm: val.riskLevel && (val.riskLevel.includes('极高') || val.riskLevel.includes('高')),
      title: val.mc,
      component: 'DetailDialog',
      pointDialogData: { ...val }
    }));
  }
};

export const MapRegistry = {
  // 水位监测点
  swz: {
    id: 'swz',
    name: '水位监测点',
    icon: 'shuiweizhan.png',
    async fetchData() {
      try {
        const { data } = await MapAPI.getRiverLevel({ bz: 'YS_SWJ_HD' });
        return DataAdapters.formatSiteData(data, this);
      } catch (e) { return []; }
    }
  },
  
  // 雨量监测点
  ylz: {
    id: 'ylz',
    name: '雨量监测点',
    icon: 'yuliangzhan.png',
    async fetchData() {
      try {
        const { data } = await MapAPI.getRainfallStation();
        return DataAdapters.formatRainfallData(data, this);
      } catch (e) { return []; }
    }
  },

  // 异常告警点
  yld: {
    id: 'yld',
    name: '异常告警点',
    icon: 'yilaodian.png',
    async fetchData() {
      try {
        const { data } = await MapAPI.getFloodPronePoints({ pageSize: -1 });
        return DataAdapters.formatFloodProneData(data.records, this);
      } catch (e) { return []; }
    }
  }
};

/**
 * 获取注册表列表形式 (供 UI 渲染)
 */
export const getRegistryList = (ids = []) => {
  const allLayers = Object.values(MapRegistry);
  if (!ids || ids.length === 0) return allLayers;
  return allLayers.filter(layer => ids.includes(layer.id));
};
