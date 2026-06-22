import jspdf from 'jspdf';
import html2canvas from 'html2canvas';
import Vue from 'vue';

/**
 * 从Vue组件生成PDF的封装函数
 * @param {Object} Component - 要渲染的Vue组件
 * @param {Object} props - 传递给组件的props
 * @param {String} fileName - 生成的PDF文件名
 */
export async function generatePdfFromComponent(Component, props, fileName) {
  // 创建并挂载Vue组件实例
  const ComponentConstructor = Vue.extend(Component);
  const instance = new ComponentConstructor({ propsData: props });
  instance.$mount();

  // 创建一个离屏容器来渲染组件，以便获取正确的布局
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '-9999px';
  container.style.left = '-9999px';
  container.style.width = '210mm'; // A4 宽度
  container.style.background = 'white';
  container.style.zIndex = '-1';
  document.body.appendChild(container);
  container.appendChild(instance.$el);
  await new Promise(resolve => Vue.nextTick(resolve));

  try {
    const pdf = new jspdf('p', 'mm', 'a4');
    const pageWidthMm = pdf.internal.pageSize.getWidth();
    const pageHeightMm = pdf.internal.pageSize.getHeight();

    // 优先选取 .report-section 作为分块，否则使用根元素的直接子节点
    let sections = instance.$el.querySelectorAll('.report-section');
    if (!sections || sections.length === 0) {
      sections = instance.$el.children;
    }

    let isFirstPdfPage = true;

    for (const section of sections) {
      const canvas = await html2canvas(section, {
        useCORS: true,
        allowTaint: true,
        scale: 2, // 提高截图清晰度
        backgroundColor: '#ffffff'
      });

      const canvasWidthPx = canvas.width;
      const pxPerMm = canvasWidthPx / pageWidthMm;
      const pageHeightPx = pageHeightMm * pxPerMm;

      // 构建“最小不可切分块”列表
      const sectionRect = section.getBoundingClientRect();
      const scaleFactor = canvas.width / sectionRect.width;
      let blocks = [];

      const directChildren = Array.from(section.querySelectorAll(':scope > *'));
      if (directChildren.length === 0) {
        blocks.push({ top: 0, height: canvas.height });
      } else {
        for (const child of directChildren) {
          const tableRows = child.querySelectorAll && child.querySelectorAll('tr');
          if (tableRows && tableRows.length > 0) {
            for (const tr of tableRows) {
              const r = tr.getBoundingClientRect();
              const top = Math.round((r.top - sectionRect.top) * scaleFactor);
              const height = Math.max(1, Math.round(r.height * scaleFactor));
              blocks.push({ top, height });
            }
          } else {
            const r = child.getBoundingClientRect();
            const top = Math.round((r.top - sectionRect.top) * scaleFactor);
            const height = Math.max(1, Math.round(r.height * scaleFactor));
            blocks.push({ top, height });
          }
        }
      }

      // 将blocks聚合成适合单页的 page-chunks
      const pageChunks = [];
      let currStart = null;
      let currEnd = null;
      for (const b of blocks) {
        if (b.height > pageHeightPx) { // 单个块超出一页，单独处理
          if (currStart !== null) {
            pageChunks.push({ top: currStart, height: currEnd - currStart, scaleToFit: false });
          }
          pageChunks.push({ top: b.top, height: b.height, scaleToFit: true });
          currStart = currEnd = null;
          continue;
        }

        if (currStart === null) {
          currStart = b.top;
          currEnd = b.top + b.height;
        } else if (b.top + b.height - currStart <= pageHeightPx) {
          currEnd = b.top + b.height;
        } else {
          pageChunks.push({ top: currStart, height: currEnd - currStart, scaleToFit: false });
          currStart = b.top;
          currEnd = b.top + b.height;
        }
      }
      if (currStart !== null) {
        pageChunks.push({ top: currStart, height: currEnd - currStart, scaleToFit: false });
      }
      
      // 遍历pageChunks，将它们添加到PDF中
      for (const chunk of pageChunks) {
        if (!isFirstPdfPage) {
          pdf.addPage();
        }

        const tmpCanvas = document.createElement('canvas');
        if (chunk.scaleToFit) {
          const scaleDown = pageHeightPx / chunk.height;
          tmpCanvas.width = Math.max(1, Math.round(canvasWidthPx * scaleDown));
          tmpCanvas.height = Math.max(1, Math.round(pageHeightPx));
          tmpCanvas.getContext('2d').drawImage(canvas, 0, chunk.top, canvasWidthPx, chunk.height, 0, 0, tmpCanvas.width, tmpCanvas.height);
        } else {
          tmpCanvas.width = canvasWidthPx;
          tmpCanvas.height = Math.max(1, Math.round(chunk.height));
          tmpCanvas.getContext('2d').drawImage(canvas, 0, chunk.top, canvasWidthPx, chunk.height, 0, 0, tmpCanvas.width, tmpCanvas.height);
        }

        const imgData = tmpCanvas.toDataURL('image/png');
        const imgWidthMm = (tmpCanvas.width / pxPerMm);
        const imgHeightMm = (tmpCanvas.height / pxPerMm);
        const marginX = 10;
        const marginY = 10;
        let finalWidth = pageWidthMm - marginX * 2;
        let finalHeight = imgHeightMm * (finalWidth / imgWidthMm);

        if (finalHeight > pageHeightMm - marginY * 2) {
            finalHeight = pageHeightMm - marginY * 2;
            finalWidth = imgWidthMm * (finalHeight / imgHeightMm);
        }

        const posX = (pageWidthMm - finalWidth) / 2;
        const posY = marginY;

        pdf.addImage(imgData, 'PNG', posX, posY, finalWidth, finalHeight);
        isFirstPdfPage = false;
      }
    }

    pdf.save(fileName);
  } finally {
    // 清理DOM
    document.body.removeChild(container);
    instance.$destroy();
  }
}
