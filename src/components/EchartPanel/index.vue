<template>
  <div class="panel-content">
    <Echart :options="chartOptions" />
  </div>
</template>

<script>
import Echart from '@/components/Echart/index.vue'

export default {
  name: 'EchartPanel',
  components: {
    Echart
  },
  props: {
    options: {
      type: Object,
      required: true
    },
    url: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      chartOptions: {}
    }
  },
  watch: {
    options: {
      handler(val) {
        this.chartOptions = val
        this.getPanelData()
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    getPanelData() {
      this.$axios.get(this.url).then(res => {
        this.chartOptions = res.data
      })
    }
  }
}
</script> 