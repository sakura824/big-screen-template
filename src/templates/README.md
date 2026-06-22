# 📦 模板系统

## 概述

模板系统提供了多个预设配置,让用户可以快速切换不同的业务场景,无需手动修改配置文件。

---

## 🎨 可用模板

### 1. 防汛监测模板 (flood-monitor)
**适用场景**: 城市防汛、水利监测、涝情预警

**特点**:
- 监测类型: 水位监测、雨量监测、积淹点
- 风险等级: 极高/高/中/低风险
- 蓝色主题色调

### 2. 交通监控模板 (traffic-monitor)
**适用场景**: 城市交通、智慧交通、路况监测

**特点**:
- 监测类型: 车流监测、路况监测、停车场
- 状态等级: 畅通/缓行/拥堵/严重拥堵/交通管制
- 蓝色主题色调

### 3. 环境监测模板 (environment-monitor)
**适用场景**: 空气质量监测、环保监测、污染源监控

**特点**:
- 监测类型: 空气质量、噪声监测、水质监测
- 质量等级: 优/良/轻度污染/中度污染/重度污染
- 紫色主题色调

### 4. 通用监控模板 (generic-monitor)
**适用场景**: 通用数据监控、自定义业务场景

**特点**:
- 监测类型: 可自定义
- 风险等级: 正常/关注/预警/告警/紧急
- 蓝色主题色调

---

## 🚀 使用方法

### 方法1: 代码中切换模板

```javascript
import { applyTemplate } from '@/templates'

// 应用防汛模板
applyTemplate('flood-monitor')

// 应用交通模板
applyTemplate('traffic-monitor')

// 应用环境模板
applyTemplate('environment-monitor')

// 应用通用模板
applyTemplate('generic-monitor')
```

### 方法2: 在main.js中设置默认模板

```javascript
// src/main.js
import { applyTemplate } from '@/templates'

// 应用默认模板
applyTemplate('generic-monitor')
```

### 方法3: 获取所有模板列表

```javascript
import { getTemplateList } from '@/templates'

const templates = getTemplateList()
console.log(templates)
// [
//   { id: 'flood-monitor', name: '防汛监测', ... },
//   { id: 'traffic-monitor', name: '交通监控', ... },
//   ...
// ]
```

---

## 📝 模板配置结构

每个模板包含以下配置:

```javascript
{
  project: {
    name: '模板名称',
    description: '模板描述'
  },

  regions: [
    { code: '区域代码', name: '区域名称', color: '颜色' }
  ],

  monitorTypes: [
    {
      id: '类型ID',
      name: '类型名称',
      icon: '图标文件',
      color: '颜色',
      fields: ['字段1', '字段2', '字段3']
    }
  ],

  map: {
    center: [经度, 纬度],
    zoom: 缩放级别,
    defaultBaseLayer: '默认底图'
  },

  theme: {
    colors: { ... },
    riskLevels: { ... },
    chartColors: [ ... ]
  },

  panels: {
    leftWidth: '面板宽度',
    rightWidth: '面板宽度'
  }
}
```

---

## 🔧 自定义模板

### 创建自定义模板

```javascript
import { importCustomTemplate } from '@/templates'

const customConfig = {
  project: {
    name: '我的自定义大屏',
    description: '专属业务场景'
  },
  // ... 其他配置
}

const customTemplate = importCustomTemplate(customConfig, '我的模板')
console.log(customTemplate.id) // custom-1234567890
```

### 导出模板

```javascript
import { exportTemplate } from '@/templates'

const jsonStr = exportTemplate('flood-monitor')
console.log(jsonStr) // JSON字符串

// 保存为文件
const blob = new Blob([jsonStr], { type: 'application/json' })
const url = URL.createObjectURL(blob)
// ... 下载逻辑
```

---

## 💡 最佳实践

### 1. 根据业务选择合适的模板

- 水利/防汛 → `flood-monitor`
- 交通/出行 → `traffic-monitor`
- 环保/环境 → `environment-monitor`
- 其他场景 → `generic-monitor`

### 2. 在模板基础上微调

```javascript
import { getTemplate, mergeConfig } from '@/templates'

// 获取基础模板
const baseTemplate = getTemplate('generic-monitor')

// 在基础上微调
const customConfig = mergeConfig({
  project: baseTemplate.config.project,
  theme: {
    colors: {
      primary: '#FF0000' // 修改主色
    }
  }
})
```

### 3. 模板持久化

当前使用的模板ID会自动保存到 `localStorage`,刷新页面后保持不变。

```javascript
import { getCurrentTemplate } from '@/templates'

const currentId = getCurrentTemplate()
console.log(currentId) // 'generic-monitor'
```

---

## 📂 文件结构

```
src/templates/
├── index.js                    # 模板管理器
├── flood-monitor.js            # 防汛监测模板
├── traffic-monitor.js          # 交通监控模板
├── environment-monitor.js      # 环境监测模板
└── generic-monitor.js          # 通用监控模板
```

---

## 🔄 模板切换流程

```
1. 调用 applyTemplate(templateId)
   ↓
2. 加载模板配置
   ↓
3. 合并到全局配置
   ↓
4. 应用主题样式 (CSS变量)
   ↓
5. 保存到 localStorage
   ↓
6. 完成 ✅
```

---

## ⚠️ 注意事项

1. **切换模板会覆盖当前配置**: 建议在项目启动时设置,避免运行时频繁切换
2. **需要重启服务**: 某些配置项需要重启开发服务器才能生效
3. **自定义模板不持久化**: 导入的自定义模板仅在当前会话有效,刷新后失效
4. **图标文件需自行准备**: 模板中的icon文件路径需要对应的图片资源

---

## 🆘 常见问题

**Q: 如何恢复默认配置?**  
A: 应用通用模板即可: `applyTemplate('generic-monitor')`

**Q: 可以在运行时切换模板吗?**  
A: 可以,但建议刷新页面以确保所有组件加载新配置

**Q: 如何保存自定义模板?**  
A: 使用 `exportTemplate` 导出为JSON,下次通过 `importCustomTemplate` 导入

**Q: 模板和配置文件的关系?**  
A: 模板是预设的配置组合,最终会合并到 `src/config/` 中的配置
