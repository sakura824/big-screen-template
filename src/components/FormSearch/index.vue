<template>
  <el-form
    class="gsd-form"
    :class="{ 'gsd-form-shrink': isShrink }"
    ref="form"
    :model="dataModel"
    :inline="true"
    v-bind="$props"
  >
    <template v-for="(item, key) in formConfig">
      <template v-if="item.type == 'slotCustom'">
        <slot :name="item.key" :slotItem="item" :model="dataModel" :slotKey="item.key"></slot>
      </template>
      <div
        v-else-if="item.type === 'buttons'"
        class="btn-container"
        :key="'btns' + key"
        style="grid-column: -1"
      >
        <template v-for="(btnItem, btnIndex) in item.value">
          <el-button
            class="btn btn-primary"
            size="small"
            type="primary"
            v-if="btnItem === 'reset'"
            :icon="item.icons ? item.icons[btnKey] : ''"
            :key="'reset' + btnIndex"
            @click="handleReset"
          >重置</el-button>
          <div
            class="btn-flex"
            v-else-if="btnItem === 'flex'"
            icon-class="btn-form-flex"
            class-name="icon-btn-form-flex"
            :key="'flex' + btnIndex"
            style="order: 999"
            @click="handleFlexClick"
            v-html="eclipseIcon"
          ></div>
        </template>
        <slot :name="item.key" :slotKey="item.key"></slot>
      </div>
      <el-form-item
        v-else-if="item.type === 'headSlot'"
        style="margin-right: 16px"
        :size="item.size"
        :key="key"
      >
        <slot
          :name="item.key"
          :model="dataModel"
          :slotKey="item.key"
        ></slot>
      </el-form-item>
      <el-form-item
        v-else
        class="item"
        :style="{ 'grid-column-start': 'span ' + item.area }"
        :key="key"
      >
        <el-input
          class="form-item-component" :style="{width: item.width || '160px'}"
          v-if="item.type === 'text'"
          v-model.trim="dataModel[item.key]"
          :modelKey="item.key"
          v-bind="item.props"
          @input="handleInputChange(item)"
          @keydown.enter.prevent.native="handleAutoSearch"
        ></el-input>
        <el-input
          class="form-item-component" :style="{width: item.width || '160px'}"
          v-else-if="item.type === 'numStr'"
          v-model.trim="dataModel[item.key]"
          v-bind="item.props"
          @input="handleInputChange(item)"
          @keydown.enter.prevent.native="handleAutoSearch"
        ></el-input>
        <template v-else-if="item.type === 'date'">
          <el-date-picker
            :append-to-body="false"
            class="form-item-component" :style="{width: item.width || '160px'}"
            v-model="dataModel[item.key]"
            v-bind="item.props"
            @change="handleDateChangeAuto(item, $event)"
          >
          </el-date-picker>
        </template>
         <template v-else-if="item.type === 'datetime'">
          <el-date-picker
            type="datetime"
            class="form-item-component" :style="{width: item.width || '160px'}"
            v-model="dataModel[item.key]"
            :value-format="item.props.valueFormat||`yyyy-MM-dd`"
            :placeholder="item.placeholder"
            v-bind="item.props"
            :default-value="item.defaultValue"
            :picker-options="{
              format: 'yyyy-MM-dd HH:mm:ss',
              valueFormat: 'yyyy-MM-dd HH:mm:ss'
            }"
            @change="handleDateChangeAuto(item, $event)"
          >
          </el-date-picker>
        </template>
        <template v-else-if="item.type === 'dpi'">
          <el-input
            class="form-item-component" :style="{width: item.width || '160px'}"
            v-model.trim="dataModel[item.key]"
            v-bind="item.props"
            @input="handleInputChange(item)"
            :placeholder="item.placeholder"
            @keydown.enter.prevent.native="handleAutoSearch"
          ><i slot="suffix" style="font-style: normal; font-size: 14px">%</i></el-input>
          <span class="form-item-line">——</span>
          <el-input
            class="form-item-component" :style="{width: item.width || '160px'}"
            v-model.trim="dataModel[item.keys]"
            v-bind="item.props"
            @input="handleInputChange(item)"
            :placeholder="item.placeholder"
            @keydown.enter.prevent.native="handleAutoSearch"
          >
            <i slot="suffix" style="font-style: normal; font-size: 14px">%</i>
          </el-input>
        </template>
        <template v-else-if="item.type === 'select'">
          <el-select class="form-item-component"
           :popper-append-to-body="false"
           :style="{width: item.width || '160px'}" 
           v-model="dataModel[item.key]" 
           v-bind="item.props" 
           @change="handleSelectChangeAuto(item, $event)"
           :placeholder="item.placeholder" filterable>
            <el-option
              v-for="option in item.options"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            >
            </el-option>
          </el-select>
        </template>
        <slot
          v-else-if="item.type === 'slot'"
          :name="item.key"
          :model="dataModel"
          :slotKey="item.key"
        ></slot>
      </el-form-item>
    </template>
  </el-form>
</template>

<script>
/**
 * 恢复说明：还原了 FormSearch 的浅色样式，去除了强制覆盖 .el-input__inner 为黑色半透明的逻辑；
 * 还原了 Flex 和 Grid 排版结构。保留了请求逻辑层的剥离和自动搜索功能。
 */
import elementFormMixin from './mixins/elementFormMixin'
import { dealRowData, defaultValue } from './config'
import { eclipseIcon } from './icons/icon'

export default {
  name: 'FormSearch',
  model: {
    prop: 'model',
    event: 'modelSync'
  },
  mixins: [elementFormMixin],
  props: {
    config: { type: Array, required: true },
    model: { type: Object },
    autoFetch: { type: Boolean, default: true },
    tableRef: String,
    autoSearchDelay: { type: Number, default: 800 }
  },
  data() {
    return {
      isLoaded: false,
      dataModel: {},
      formConfig: [],
      resetModel: {},
      isShrink: false,
      randowId: '',
      eclipseIcon,
      timer: '',
      autoSearchTimer: null,
      grid: ((this.config[0].length - 1) * 4)
    }
  },
  created() {
    this.init()
  },
  methods: {
    async init() {
      this.randowId = 'gsd-form-' + Math.floor(Math.random() * 10000)
      if (!this.config.length) return
      let config = this.config
      const grid = this.grid
      if (Object.prototype.toString.call(config[0]) === '[object Object]') {
        config = [config]
      }
      config = config.map(row => dealRowData(row, grid)).flat()
      const model = {}, resetModel = {}
      const configPromises = config.map(async item => {
        if (item.type !== 'buttons') {
          model[item.key] = this.model[item.key] || defaultValue[item.key]
          resetModel[item.Key] = item.resetValue || defaultValue[item.key]
        }
        if(item.initValue) {
          model[item.key] = item.initValue
        }
      })
      this.dataModel = model
      const _this = this
      _this.$emit('modelSync', model)
      this.dataModel = new Proxy(this.dataModel, {
        set(target, propKey, receiver) {
          const value = Reflect.set(target, propKey, receiver)
          _this.$emit('modelSync', target)
          return value
        }
      })
      this.resetModel = resetModel
      this.formConfig = config
      await Promise.all(configPromises)
      this.isLoaded = true
    },
    tryFetch() {
      if (this.autoFetch && this.tableRef) {
          this.$parent?.$refs[this.tableRef]?.fetch()
      }
    },
    handleSearch() {
      this.tryFetch()
      this.$emit('search', this.model)
    },
    handleAutoSearch() {
      this.tryFetch()
      this.$emit('search', this.model)
    },
    handleReset() {
      Object.keys(this.dataModel).map(key => {
        this.dataModel[key] = this.resetModel[key]
      })
      this.tryFetch()
      this.$emit('reset', this.model)
    },
    handleFlexClick() {
      this.isShrink = !this.isShrink
    },
    handleInputChange(item) {
      if (this.autoSearchTimer) clearTimeout(this.autoSearchTimer)
      if (item && (item.type === 'text' || item.type === 'dpi')) {
        this.dataModel[item.key] = this.dataModel[item.key].replace(/[;,"()，""'''；<>\[\]\\ ]/g, '')
      }
      this.autoSearchTimer = setTimeout(() => {
        this.handleAutoSearch()
        this.$emit('changeVal')
      }, this.autoSearchDelay)
    },
    handleSelectChangeAuto(item, val) {
      this.$emit('selectChange', { currentValue: val, ...item })
      this.handleAutoSearch()
    },
    handleDateChangeAuto(item, val) {
      this.$emit('dateChange', { currentValue: val, ...item })
      this.handleAutoSearch()
    }
  },
  beforeDestroy() {
    if (this.autoSearchTimer) clearTimeout(this.autoSearchTimer)
    if (this.timer) clearTimeout(this.timer)
  }
}
</script>

<style lang="scss" scoped>
.gsd-form {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
  transition: height 0.28s;
  margin-bottom: 10px;
  border-radius: 10px;
  padding: 14px 14px 0 0;
  
  .form-item-line { padding: 0 10px; }
  
  .item {
    display: flex !important;
    .form-item-component { max-width: 100%; }
    ::v-deep .el-form-item__label {
      flex-shrink: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #fff; // 这里可以保留因为如果是在 PanelBox 里背景本身可能是深色图片
    }
    ::v-deep .el-form-item__content { overflow: hidden; }
  }
  
  .btn-container {
    flex: auto;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    height: 40px;
    margin-bottom: 14px;
  }
  
  .icon-btn-form-flex { width: 32px; height: 32px; }
  
  .btn-flex {
    width: 32px;
    height: 32px;
    margin-left: 10px;
    cursor: pointer;
  }
}

.gsd-form-shrink {
  height: 63px !important;
  overflow: hidden;
}

::v-deep {
  .el-form-item__content { display: flex !important; }
}

::v-deep .el-range-editor.el-input__inner {
  height: 36px;
  line-height: 36px;
}

::v-deep .el-range-editor--small .el-range-separator,
::v-deep .el-range-editor--small .el-range__icon,
::v-deep .el-range-editor--small .el-range__close-icon {
  line-height: 30px;
}

::v-deep .el-form-item--medium.el-form-item {
  margin-bottom: 14px;
}

::v-deep .el-picker-panel {
  top: 250px !important;
  left: auto !important;
}
</style>
