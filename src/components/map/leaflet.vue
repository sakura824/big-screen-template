<template>
  <div class="map-container" ref="mapContainer"></div>
</template>

<script>
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { mapGetters } from 'vuex';
import { MapAPI } from '@/api/map';
// 引入热力图插件 (保留大屏核心能力)
import 'leaflet.heat';

/**
 * [配置] 天地图服务配置
 */
const TDT_TOKEN = "1f3ba8696bffcb2500c9e7d67129f0a3";
const TDT_URL = 'http://t0.tianditu.gov.cn';

const layerConfigs = {
  img: { base: 'img_w', label: 'cia_w' },
  vec: { base: 'vec_w', label: 'cva_w' },
  ter: { base: 'ter_w', label: 'cta_w' }
};

export default {
  name: "LeafletMap",
  props: {
    center: {
      type: Array,
      default: () => [32.40, 119.44] // [纬度, 经度] - [配置] 默认中心点
    },
    zoom: {
      type: Number,
      default: 13
    },
    mapLayer: {
      type: String,
      default: 'img'
    }
  },
  data() {
    return {
      mapInstance: null,
      baseLayers: {},
      markersMap: new Map(),
      dynamicLayers: new Map() // 统一管理 GeoJSON、热力图等动态图层
    };
  },
  computed: {
    // 监听 Vuex 中的标准化地图数据总线
    ...mapGetters("map", ["mapMarkers", "activeLayer", "focusBounds"])
  },
  watch: {
    mapLayer: {
      handler(val) { this.switchBaseLayer(val); },
      immediate: false
    },
    // 响应式渲染点位
    mapMarkers: {
      handler(val) { this.renderMarkers(val); },
      deep: true
    },
    // 响应式渲染业务图层
    activeLayer: {
      handler(val) { this.handleLayerChange(val); },
      deep: true
    },
    focusBounds: {
      handler(val) {
        if (val && val.length > 0) {
          this.setViewByBounds(val);
        }
      },
      deep: true
    }
  },
  mounted() {
    this.initMap();
  },
  beforeDestroy() {
    this.destroyMap();
  },
  methods: {
    /**
     * 1. 地图生命周期管理
     */
    initMap() {
      this.mapInstance = L.map(this.$refs.mapContainer, {
        zoom: this.zoom,
        center: this.center,
        zoomControl: false,
        crs: L.CRS.EPSG3857,
        preferCanvas: true, // 提升大量点位渲染性能
        attributionControl: false
      });
      
      this.loadBaseMaps();
      
      this.$nextTick(() => {
        this.$emit("map-loaded");
        this.mapInstance._onResize();
      });
    },

    destroyMap() {
      this.clearAllMarkers();
      this.clearAllDynamicLayers();
      if (this.mapInstance) {
        this.mapInstance.remove();
        this.mapInstance = null;
      }
    },

    /**
     * 2. 底图系统管理
     */
    loadBaseMaps() {
      const params = { maxZoom: 18, zIndex: 0 };
      Object.entries(layerConfigs).forEach(([type, config]) => {
        this.baseLayers[type] = {
          base: L.tileLayer(`${TDT_URL}/${config.base}/wmts?layer=${config.base.split('_')[0]}&style=default&tilematrixset=w&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk=${TDT_TOKEN}`, params),
          label: L.tileLayer(`${TDT_URL}/${config.label}/wmts?layer=${config.label.split('_')[0]}&style=default&tilematrixset=w&Service=WMTS&Request=GetTile&Version=1.0.0&Format=tiles&TileMatrix={z}&TileCol={x}&TileRow={y}&tk=${TDT_TOKEN}`, { ...params, zIndex: 1 })
        };
      });
      this.switchBaseLayer(this.mapLayer);
    },

    switchBaseLayer(layerType) {
      if (!this.mapInstance) return;
      
      // 移除旧底图
      Object.values(this.baseLayers).forEach(layers => {
        if (this.mapInstance.hasLayer(layers.base)) this.mapInstance.removeLayer(layers.base);
        if (this.mapInstance.hasLayer(layers.label)) this.mapInstance.removeLayer(layers.label);
      });
      
      const actualType = layerType.includes('vec') ? 'vec' : layerType;
      
      if (this.baseLayers[actualType]) {
        // [配置] 处理特殊的科技蓝滤镜
        if (layerType.includes('vec')) {
          this.baseLayers[actualType].base.options.className = layerType === 'default_vec' ? '' : 'VEC-LAYER';
        }
        this.baseLayers[actualType].base.addTo(this.mapInstance);
        this.baseLayers[actualType].label.addTo(this.mapInstance);
      }
    },

    /**
     * 3. 业务点位渲染体系
     */
    renderMarkers(markers) {
      this.clearAllMarkers();
      if (!markers || !markers.length) return;

      markers.forEach(point => {
        if (!point.latlng) return;
        
        // 生成自定义图标
        const iconHtml = point.icon 
          ? `<img src="${require(`@/assets/images/legendIcon1/${point.icon}`)}" style="width:28px;height:32px;"/>`
          : `<div class="default-marker"></div>`;
          
        const icon = L.divIcon({
          className: "custom-marker-icon",
          html: `<div class="marker-pin">${iconHtml}</div>`,
          iconSize: [28, 32],
          iconAnchor: [14, 32]
        });

        const marker = L.marker(point.latlng, { icon, title: point.title });
        
        // 绑定事件
        marker.on('click', () => {
          this.$emit("marker-click", point);
        });

        marker.addTo(this.mapInstance);
        
        // 报警状态闪烁控制
        if (point.isAlarm) {
          const el = marker.getElement();
          if (el) {
            el.style.setProperty('--glow-color', point.scintillationColor || 'red');
            L.DomUtil.addClass(el, 'MARKER-FOCUS');
          }
        }

        this.markersMap.set(point.id, marker);
      });
    },

    clearAllMarkers() {
      this.markersMap.forEach(marker => this.mapInstance.removeLayer(marker));
      this.markersMap.clear();
    },

    /**
     * 4. 动态业务图层控制 (GeoJSON / WMTS / 热力图)
     */
    async handleLayerChange(layerConfig) {
      if (!layerConfig || !layerConfig.active) {
        if (layerConfig && this.dynamicLayers.has(layerConfig.id)) {
          this.mapInstance.removeLayer(this.dynamicLayers.get(layerConfig.id));
          this.dynamicLayers.delete(layerConfig.id);
        }
        return;
      }
      
      // 模拟加载 GeoJSON (支持 Mock 数据流)
      if (layerConfig.type === 'geojson_mock' && layerConfig.mockId) {
        try {
          const { data } = await MapAPI.getBusinessLayerData(layerConfig.mockId);
          const geoLayer = L.geoJSON(data, {
            style: layerConfig.style || { color: '#0099FF', weight: 2, fillOpacity: 0.2 },
            onEachFeature: (feature, layer) => {
              if (feature.properties && feature.properties.name) {
                layer.bindTooltip(feature.properties.name, { direction: 'center', className: 'district-label', permanent: true });
              }
            }
          }).addTo(this.mapInstance);
          
          this.dynamicLayers.set(layerConfig.id, geoLayer);

          // [新增] 自动定位到图层所在的地理范围
          if (geoLayer.getBounds().isValid()) {
            this.mapInstance.fitBounds(geoLayer.getBounds(), { padding: [50, 50] });
          }
        } catch (e) {
          console.error("加载模拟业务图层失败", e);
        }
      }
    },

    /**
     * [新增] 传入经纬度数组，自动调整地图视角
     */
    setViewByBounds(latlngs) {
      if (!this.mapInstance || !latlngs.length) return;
      const bounds = L.latLngBounds(latlngs);
      if (bounds.isValid()) {
        this.mapInstance.fitBounds(bounds, { padding: [100, 100] });
      }
    },

    clearAllDynamicLayers() {
      this.dynamicLayers.forEach(layer => this.mapInstance.removeLayer(layer));
      this.dynamicLayers.clear();
    },

    /**
     * 5. 视角与基础控制
     */
    setView(center, zoom) {
      if (this.mapInstance) this.mapInstance.setView(center, zoom);
    },
    
    enlarge() {
      if (this.mapInstance) this.mapInstance.zoomIn();
    },
    
    shrink() {
      if (this.mapInstance) this.mapInstance.zoomOut();
    }
  }
};
</script>

<style lang="scss">
// 全局动画与滤镜必须在非 scoped 下
.VEC-LAYER {
  // 科技蓝滤镜算法
  filter: invert(82%) sepia(80%) hue-rotate(180deg) saturate(340%);
}

@keyframes glow {
  0% { filter: drop-shadow(0 0 0px var(--glow-color, red)); }
  50% { filter: drop-shadow(0 0 10px var(--glow-color, red)); }
  100% { filter: drop-shadow(0 0 0px var(--glow-color, red)); }
}

.MARKER-FOCUS {
  animation: glow 1s ease-out infinite;
}
</style>

<style lang="scss" scoped>
.map-container {
  width: 100%;
  height: 100%;
  z-index: 0;
  background-color: #071533; // 预防底图未加载时的白屏
}

.custom-marker-icon {
  background: none;
  border: none;
  .marker-pin {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .default-marker {
    width: 16px;
    height: 16px;
    background: #0099FF;
    border: 2px solid #fff;
    border-radius: 50%;
  }
}
</style>

