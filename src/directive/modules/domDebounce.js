import { debounce } from 'lodash';

//div防抖
export default {
  bind(el, binding) {
    if (typeof binding.value !== 'function') {
      return;
    }
    const delay = binding.arg || 1000;  //默认一秒
    const debouncedHandler = debounce(() => {
      binding.value();
    }, delay, {
      leading: true, 
      trailing: false
    });
    el.addEventListener('click', debouncedHandler);
    el._debouncedHandler = debouncedHandler;
  },
  unbind(el) {
    if (el._debouncedHandler) {
      el.removeEventListener('click', el._debouncedHandler);
    }
  }
};
