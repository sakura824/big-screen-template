export default {
  bind(el, binding, vnode) {
    // 获取必要参数
    const options = binding.value || {};
    const ctx = vnode.componentInstance || vnode.context;
    
    // 初始化滚动状态
    el._autoScroll = {
      timer: null,
      isScrolling: false,
      currentPosition: 0,
      rowHeight: 0, // 将在inserted钩子中计算
      needScroll: false, // 将在inserted钩子中计算
      wheelDirection: 0,
      wheelQueue: 0,
      isWheeling: false,
      manualScrollTimeout: null,
      startScrollTimeout: null,
      
      // 配置参数
      duration: options.speed || options.duration || 0.4, // 支持两种参数名
      dataLength: options.dataLength || 0,  // 数据长度
      autoStart: options.autoStart !== false, // 默认为true，控制是否自动开始滚动
      
      // 方法
      calculateRowHeight() {
        // 获取表格行元素
        const tableRow = el.querySelector('.el-table__row');
        if (tableRow) {
          this.rowHeight = tableRow.offsetHeight + 8; // 加8px间距
          return this.rowHeight;
        }
        return 0;
      },
      
      checkNeedScroll() {
        // 使用传入的高度或者获取容器高度
        const containerHeight = options.contentHeight || el.closest('.table-body-wrapper')?.offsetHeight || el.offsetHeight;
        if (!this.rowHeight) this.calculateRowHeight();
        const contentHeight = this.rowHeight * this.dataLength;
        this.needScroll = contentHeight > containerHeight && this.dataLength > 1;
        return this.needScroll;
      },
      
      // 尝试在组件上下文找处理方法
      findHandleRowShift() {
        // 优先检查绑定值中的回调
        if (typeof options.onRowShift === 'function') {
          return options.onRowShift;
        }
        
        // 然后检查组件方法
        if (ctx && typeof ctx.handleRowShift === 'function') {
          return ctx.handleRowShift.bind(ctx);
        }
        
        // 最后提供默认实现
        return (count) => {
          // 默认的行移动实现
          if (!ctx || !ctx.results || !Array.isArray(ctx.results)) {
            console.warn('没有找到可移动的数据数组，无法更新数据');
            return;
          }
          
          const results = ctx.results;
          
          if (count > 0) {
            // 向下滚动
            for (let i = 0; i < Math.abs(count); i++) {
              const firstRow = results.shift();
              if (firstRow) {
                results.push(firstRow);
              }
            }
          } else if (count < 0) {
            // 向上滚动
            for (let i = 0; i < Math.abs(count); i++) {
              const lastRow = results.pop();
              if (lastRow) {
                results.unshift(lastRow);
              }
            }
          }
        };
      },
      
      findUpdateStyleMethod() {
        // 优先检查绑定值中的回调
        if (typeof options.updateStyle === 'function') {
          return options.updateStyle;
        }
        
        // 然后检查组件方法
        if (ctx && typeof ctx.updateScrollStyle === 'function') {
          return ctx.updateScrollStyle.bind(ctx);
        }
        
        // 最后提供默认实现 - 直接修改DOM或者设置组件的scrollStyle属性
        return (style) => {
          if (ctx && ctx.scrollStyle !== undefined) {
            // 如果组件有scrollStyle属性，则更新
            ctx.scrollStyle = {...ctx.scrollStyle, ...style};
          } else {
            // 否则直接修改DOM样式
            for (const key in style) {
              el.style[key] = style[key];
            }
          }
        };
      },
      
      startScroll() {
        if (!this.autoStart) return; // 🚨 禁止自动滚动
        if (!this.checkNeedScroll()) return;
        if (this.timer) return;
        
        this.isScrolling = true;
        let startTime = performance.now();
        
        // 获取处理方法
        const handleRowShift = this.findHandleRowShift();
        const updateStyle = this.findUpdateStyleMethod();
        
        const animate = (now) => {
          if (!this.isScrolling) {
            cancelAnimationFrame(this.timer);
            this.timer = null;
            return;
          }
          
          const elapsed = now - startTime;
          
          // 每16ms (约60fps)更新一次位置
          if (elapsed > 16) {
            startTime = now;
            this.currentPosition -= this.duration;
            
            // 如果滚动超过一行高度，移动数据
            if (Math.abs(this.currentPosition) >= this.rowHeight) {
              // 调用数据移动方法
              handleRowShift(1); // 1表示向下滚动一行
              
              // 重置位置
              this.currentPosition = 0;
            }
            
            // 更新滚动样式
            updateStyle({
              transform: `translateY(${this.currentPosition}px)`,
              transition: 'none'
            });
          }
          
          this.timer = requestAnimationFrame(animate.bind(this));
        };
        
        this.timer = requestAnimationFrame(animate.bind(this));
      },
      
      pauseScroll() {
        this.isScrolling = false;
      },
      
      handleWheel(event) {
        if (!this.checkNeedScroll()) return;
        event.preventDefault();
        
        // 暂停自动滚动
        this.pauseScroll();
        
        // 累积滚动方向和次数
        const direction = event.deltaY > 0 ? 1 : -1;
        this.wheelDirection = direction;
        this.wheelQueue += direction;
        
        // 如果已经在处理滚轮事件，则不再重复处理
        if (this.isWheeling) return;
        
        // 使用节流函数处理滚轮事件
        this.throttledWheelHandler();
      },
      
      throttledWheelHandler() {
        if (this.wheelQueue === 0) {
          this.isWheeling = false;
          return;
        }
        
        this.isWheeling = true;
        
        // 获取当前积累的方向
        const moveCount = Math.abs(this.wheelQueue);
        const moveDirection = this.wheelQueue > 0 ? 1 : -1;
        
        // 重置队列计数
        this.wheelQueue = 0;
        
        // 获取处理方法
        const handleRowShift = this.findHandleRowShift();
        const updateStyle = this.findUpdateStyleMethod();
        
        // 移动数据
        handleRowShift(moveDirection * moveCount);
        
        // 重置位置
        this.currentPosition = 0;
        updateStyle({
          transform: `translateY(0)`,
          transition: 'none'
        });
        
        // 延迟处理下一批滚轮事件
        const self = this; // 保存正确的this引用
        setTimeout(() => {
          if (self.wheelQueue !== 0) {
            self.throttledWheelHandler();
          } else {
            self.isWheeling = false;
            
            // 如果鼠标已移出，则重新开始自动滚动
            if (!el.matches(':hover')) {
              clearTimeout(self.manualScrollTimeout);
              if (self.autoStart) { // 🚨 禁止在 autoStart=false 时恢复滚动
                self.manualScrollTimeout = setTimeout(() => {
                  self.startScroll();
                }, 300);
              }
            }
          }
        }, 50); // 节流间隔50ms
      },
      
      // 确保行高和滚动状态正确计算的方法
      ensureScrollSetup() {
        // 尝试计算行高
        if (!this.rowHeight) {
          this.calculateRowHeight();
        }
        
        // 如果行高还是0，可能DOM还没有完全渲染，稍后再试
        if (!this.rowHeight) {
          const self = this; // 保存正确的this引用
          setTimeout(() => self.ensureScrollSetup(), 200);
          return false;
        }
        
        // 检查是否需要滚动
        return this.checkNeedScroll();
      },
      
      // 初始化滚动 - 用于在组件挂载后自动开始滚动
      initScroll() {
        // 确保滚动设置正确
        if (!this.ensureScrollSetup()) {
          // 如果还不能滚动，延迟再试
          const self = this; // 保存正确的this引用
          setTimeout(() => self.initScroll(), 500);
          return;
        }
        
        // 如果设置了自动开始且需要滚动，则开始滚动
        if (this.autoStart && this.needScroll) {
          const self = this; // 保存正确的this引用
          clearTimeout(this.startScrollTimeout);
          this.startScrollTimeout = setTimeout(() => {
            self.startScroll();
          }, 800);
        }
      }
    };
    
    // 将方法绑定到el._autoScroll对象
    const methods = [
      'pauseScroll', 'startScroll', 'handleWheel', 
      'initScroll', 'ensureScrollSetup', 'throttledWheelHandler',
      'calculateRowHeight', 'checkNeedScroll',
      'findHandleRowShift', 'findUpdateStyleMethod'
    ];
    
    methods.forEach(method => {
      if (typeof el._autoScroll[method] === 'function') {
        el._autoScroll[method] = el._autoScroll[method].bind(el._autoScroll);
      }
    });
    
    // 绑定事件监听（加了 autoStart 判断）
    el.addEventListener('mouseenter', () => {
      if (el._autoScroll.autoStart) {
        el._autoScroll.pauseScroll();
      }
    });
    el.addEventListener('mouseleave', () => {
      if (el._autoScroll.autoStart) {
        el._autoScroll.startScroll();
      }
    });
    el.addEventListener('wheel', el._autoScroll.handleWheel);
  },
  
  // 当指令所在组件的 VNode 更新时调用
  update(el, binding) {
    if (!el._autoScroll) return;
    
    const newValue = binding.value || {};
    const self = el._autoScroll;
    
    // 更新必要配置
    if (newValue.speed !== undefined) {
      self.duration = newValue.speed;
    } else if (newValue.duration !== undefined) {
      self.duration = newValue.duration;
    }
    
    if (newValue.dataLength !== undefined) {
      self.dataLength = newValue.dataLength;
    }
    
    if (newValue.contentHeight !== undefined) {
      self.contentHeight = newValue.contentHeight;
    }
    
    if (newValue.autoStart !== undefined) {
      self.autoStart = newValue.autoStart;
    }
    
    // 重新检查是否需要滚动
    const needScroll = self.checkNeedScroll();
    
    // 检查是否需要开始或停止滚动
    if (needScroll && !self.isScrolling && self.autoStart) {
      clearTimeout(self.startScrollTimeout);
      self.startScrollTimeout = setTimeout(() => {
        self.startScroll();
      }, 500);
    } else if (!needScroll && self.isScrolling) {
      self.pauseScroll();
    }
  },
  
  // 在组件插入到DOM后调用一次
  inserted(el, binding) {
    if (!el._autoScroll) return;
    
    // 初始化滚动
    // 确保足够延迟，等待表格渲染完成
    setTimeout(() => {
      el._autoScroll.initScroll();
    }, 200);
  },
  
  unbind(el) {
    // 清理资源
    if (el._autoScroll) {
      if (el._autoScroll.timer) {
        cancelAnimationFrame(el._autoScroll.timer);
      }
      clearTimeout(el._autoScroll.manualScrollTimeout);
      clearTimeout(el._autoScroll.startScrollTimeout);
      
      // 移除事件监听
      el.removeEventListener('mouseenter', el._autoScroll.pauseScroll);
      el.removeEventListener('mouseleave', el._autoScroll.startScroll);
      el.removeEventListener('wheel', el._autoScroll.handleWheel);
      
      // 清除引用
      delete el._autoScroll;
    }
  }
};
