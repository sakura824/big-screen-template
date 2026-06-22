<template>
	<div class="num_ipt_box" tabindex="1">
		<el-input-number v-model="numValue" :controls="false" v-bind="$attrs"></el-input-number>
		<div v-if="unit" class="unit">{{ unit }}</div>
	</div>
</template>
<script>
export default {
	inheritAttrs: false,
	props: {
		value: {
			type: Number | String,
		},
		unit: {
			type: String,
		}
	},
	data() {
		return {
		};
	},
	computed: {
		numValue: {
			get() {
				return this.value;
			},
			set(val) {
				this.$emit('input', val);
			}
		}
	},
	methods: {
	}
};
</script>
<style lang="scss" scoped>
$height: 38px;

::v-deep .el-input__inner {
	text-align: left;
	height: $height;
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
	border: 1px solid transparent !important;
	padding-right: 5px !important;
}
::v-deep .el-input-number {
    width: 100% !important;
} 
.num_ipt_box {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    border: 1px solid rgb(225, 225, 226);
    border-radius: 4px;
    &:has(.el-input__inner:focus) {
      border-color: #2485FD;
    }
}
.unit {
  flex-shrink: 0;
	color: #409eff;
    padding-right: 15px;
}
</style>
