/**
 * [配置] 大屏适配 Tooltip 指令 (v-tooltip-fit)
 * 改造说明：替代原有 mixin 方案。由于 autofit.js 采用了 transform: scale 缩放整个 body/app，
 * 原生的组件库 tooltip 计算位置时会发生严重偏移。
 * 该指令通过读取 Vuex 中的 scale 比例，动态计算真实位置并独立渲染悬浮窗。
 */
import store from '@/store';

let tooltipEl = null;

function createTooltip() {
  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'custom-fit-tooltip';
    tooltipEl.style.position = 'fixed';
    tooltipEl.style.zIndex = '9999';
    tooltipEl.style.padding = '6px 10px';
    tooltipEl.style.background = 'rgba(0, 0, 0, 0.8)';
    tooltipEl.style.color = '#fff';
    tooltipEl.style.borderRadius = '4px';
    tooltipEl.style.fontSize = '14px';
    tooltipEl.style.pointerEvents = 'none';
    tooltipEl.style.visibility = 'hidden';
    tooltipEl.style.opacity = '0';
    tooltipEl.style.transition = 'opacity 0.2s';
    // 防止超出屏幕换行
    tooltipEl.style.whiteSpace = 'nowrap';
    document.body.appendChild(tooltipEl);
  }
}

export default {
  bind(el, binding) {
    createTooltip();

    el._mouseEnterHandler = function () {
      const content = binding.value;
      if (!content) return;

      // 检查文本是否溢出 (除非使用了 .force 修饰符)
      if (el.scrollWidth <= el.clientWidth && !binding.modifiers.force) {
        return;
      }

      tooltipEl.innerHTML = content;

      const rect = el.getBoundingClientRect();
      const scale = store.getters['common/scale'] || 1;

      // 核心修正逻辑：根据 scale 反向计算基于视口的真实像素位置
      const adjustedLeft = rect.left / scale + (rect.width / (2 * scale));
      const adjustedTop = rect.top / scale - (8 / scale);

      tooltipEl.style.left = `${adjustedLeft}px`;
      tooltipEl.style.top = `${adjustedTop}px`;
      tooltipEl.style.transform = 'translate(-50%, -100%)';

      tooltipEl.style.visibility = 'visible';
      tooltipEl.style.opacity = '1';
    };

    el._mouseLeaveHandler = function () {
      if (tooltipEl) {
        tooltipEl.style.opacity = '0';
        tooltipEl.style.visibility = 'hidden';
      }
    };

    el.addEventListener('mouseenter', el._mouseEnterHandler);
    el.addEventListener('mouseleave', el._mouseLeaveHandler);
  },

  update(el, binding) {
    // 动态更新绑定的值时，如果正处于显示状态，直接替换内容
    if (el._mouseEnterHandler && tooltipEl && tooltipEl.style.visibility === 'visible') {
      tooltipEl.innerHTML = binding.value;
    }
  },

  unbind(el) {
    el.removeEventListener('mouseenter', el._mouseEnterHandler);
    el.removeEventListener('mouseleave', el._mouseLeaveHandler);
    delete el._mouseEnterHandler;
    delete el._mouseLeaveHandler;
  }
};

