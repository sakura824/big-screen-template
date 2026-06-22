// 图例相关
export default {
    data() {
        return {
        }
    },
    methods: {
        /**
         * 构建点位数据
         * 返回结构
         * {
         *  id: 'swz',
         *  checked: true,
         *  name: '水文站',
         *  color: '#000000'
         * }
         */
        async handleLegend(legendItem) {
            /*进度条是否播放   
            进度条不存在就正常执行 存在就根据specialLegendItems筛选不需要走fn的点位数据查询
            */
            try {
                const val = this.$store.getters.sliderValue;
                const isFetch =
                    this.$store.getters.needSpecialLegendItems.includes(legendItem.id) &&
                    val !== null &&
                    val !== undefined;
                this.$store.dispatch('map/setIsFtechLegendId', !isFetch)
                if (isFetch) {
                    if (legendItem.checked) {
                        const currentTimeMarkersData = this.$store.getters.currentTimeMarkersData
                        let data, needData;
                        needData = currentTimeMarkersData[legendItem.id].markers
                        data = {
                            ...currentTimeMarkersData[legendItem.id],
                            markers: needData
                        }
                        this.$store.dispatch('map/setMarkers', data);
                    } else {
                        this.$store.dispatch('map/removeMarkers', legendItem.category);
                    }

                } else {
                    if (legendItem.checked) {
                        const data = await this.handleLegendFn(legendItem);
                        // console.log(`${legendItem.name}数据获取成功:`, data);
                        // 存储多类型图例
                        let markers = {
                            ...legendItem,
                            markers: data
                        }
                        let a = data.map(i => {
                            return {
                                latlng: i.latlng,
                                title: i.title,
                                sbbm: i.pointDialogData.sbbm
                            }
                        })
                        this.$store.dispatch('map/setMarkers', markers);
                    } else {
                        this.$store.dispatch('map/removeMarkers', legendItem.category);
                    }
                }
            } catch (error) {
                console.error(`处理${legendItem.name}图例失败:`, error);
                throw error;
            }
        },
        async handleLegendFn(legendItem) {
            if (legendItem && typeof legendItem.fetchData === 'function') {
                //单独处理易涝点图例（需要把重点保障对象合并到易涝点里）
                if (legendItem.id === 'yld') {
                    const [floodingPoint, keyProtectionUnit] = await Promise.all([
                        legendItem.fetchData(this.$request),
                        legendItem.fetchData2(this.$request)
                    ]);
                    return [...(floodingPoint || []), ...(keyProtectionUnit || [])];
                } else {
                    return await legendItem.fetchData(this.$request);
                }
            }
        },
    }
}