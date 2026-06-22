import html2canvas from 'html2canvas'

/**
 * 图片捕获工具类
 */
export class ImageCapture {
  /**
   * 创建合并后的图片
   * @param {Array} elementsConfig - 要捕获的元素配置数组
   * @returns {Promise<string>} - 返回base64格式的图片
   */
  static async createCombinedImage(elementsConfig = []) {
    const body = document.body
    
    // 默认配置
    const defaultElementsConfig = [
      { 
        selector: '#leafletMap', 
        name: 'map',
        options: { 
          useCORS: true,
          allowTaint: true,
          foreignObjectRendering: false,
          imageTimeout: 15000,
          removeContainer: true,
          scale: 1
        }
      },
      { 
        selector: '#neilao-legend', 
        name: 'legend',
        options: { 
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          scale: 2
        }
      }
    ]
    
    // 使用传入的配置或默认配置
    const elementsToCapture = elementsConfig.length > 0 ? elementsConfig : defaultElementsConfig
    
    // 获取所有元素的截图
    const captures = []
    for (const item of elementsToCapture) {
      const element = body.querySelector(item.selector)
      if (element && this.isElementVisible(element)) {
        try {
          const canvas = await html2canvas(element, item.options)
          captures.push({
            name: item.name,
            canvas: canvas,
            element: element
          })
        } catch (error) {
          console.warn(`截取${item.name}失败:`, error)
        }
      }
    }
    
    if (captures.length === 0) {
      throw new Error('没有可用的元素进行截图')
    }
    
    // 计算合并后的画布尺寸
    let totalWidth = 0
    let totalHeight = 0
    
    // 地图作为主要内容，其他元素在右侧排列
    const mapCapture = captures.find(c => c.name === 'map')
    if (mapCapture) {
      totalWidth = mapCapture.canvas.width
      totalHeight = mapCapture.canvas.height
      
      // 计算右侧元素的最大宽度
      const sideElements = captures.filter(c => c.name !== 'map')
      if (sideElements.length > 0) {
        const maxSideWidth = Math.max(...sideElements.map(c => c.canvas.width))
        totalWidth += maxSideWidth + 20 // 添加间距
      }
    } else {
      // 如果没有地图，则垂直排列所有元素
      totalWidth = Math.max(...captures.map(c => c.canvas.width))
      totalHeight = captures.reduce((sum, c) => sum + c.canvas.height + 10, -10) // 最后一个不加间距
    }
    
    // 创建合并画布
    const combinedCanvas = document.createElement('canvas')
    combinedCanvas.width = totalWidth
    combinedCanvas.height = totalHeight
    const ctx = combinedCanvas.getContext('2d')
    
    // 设置背景色
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, totalWidth, totalHeight)
    
    // 绘制元素到画布上
    let currentY = 0
    let currentX = 0
    
    if (mapCapture) {
      // 绘制地图
      ctx.drawImage(mapCapture.canvas, 0, 0)
      currentX = mapCapture.canvas.width + 20 // 右侧元素的起始X坐标
      
      // 在右侧绘制其他元素
      const sideElements = captures.filter(c => c.name !== 'map')
      for (const capture of sideElements) {
        ctx.drawImage(capture.canvas, currentX, currentY)
        currentY += capture.canvas.height + 10
      }
    } else {
      // 垂直排列所有元素
      for (const capture of captures) {
        const x = (totalWidth - capture.canvas.width) / 2 // 居中
        ctx.drawImage(capture.canvas, x, currentY)
        currentY += capture.canvas.height + 10
      }
    }
    
    return combinedCanvas.toDataURL('image/png')
  }
  
  /**
   * 检查元素是否可见
   * @param {Element} element - DOM元素
   * @returns {boolean} - 是否可见
   */
  static isElementVisible(element) {
    if (!element) return false
    const style = window.getComputedStyle(element)
    return style.display !== 'none' && 
           style.visibility !== 'hidden' && 
           style.opacity !== '0' &&
           element.offsetWidth > 0 && 
           element.offsetHeight > 0
  }
  
  /**
   * 捕获单个元素的图片
   * @param {string} selector - 元素选择器
   * @param {Object} options - html2canvas选项
   * @returns {Promise<string>} - 返回base64格式的图片
   */
  static async captureElement(selector, options = {}) {
    const element = document.querySelector(selector)
    if (!element || !this.isElementVisible(element)) {
      throw new Error(`元素 ${selector} 不存在或不可见`)
    }
    
    const defaultOptions = {
      useCORS: true,
      allowTaint: true,
      scale: 1
    }
    
    const canvas = await html2canvas(element, { ...defaultOptions, ...options })
    return canvas.toDataURL('image/png')
  }
}
