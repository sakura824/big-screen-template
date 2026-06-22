<template>
	<div class="num_ipt_box" tabindex="1">
		<el-input v-model="numValue" v-bind="$attrs"></el-input>
		<div v-if="unit" class="unit">{{ unit }}</div>
	</div>
</template>
<script>
export default {
	inheritAttrs: false,
	props: {
		value: {
			type: String | Number,
		},
		unit: {
			type: String,
		},
		numberOnly: {
			type: Boolean,
			default: false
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
				if (this.numberOnly && val !== '') {
					// 如果启用了numberOnly且输入值不为空，则验证是否为数字
					if (!/^-?\d*\.?\d*$/.test(val)) {
						// 如果不是数字格式，则不更新值
						return;
					}
				}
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
	border: 1px solid transparent!important;
	padding-right: 5px !important;
	box-shadow: none !important;
	// background: transparent !important;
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
	background-color: #fff;
	// background: linear-gradient(359deg, rgba(1, 33, 83, 0.1) 0%, #012153 100%);
	// box-shadow: inset 0 3px 18px 1px #054686;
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
