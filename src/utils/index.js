import FileSaver from "file-saver";
import XLSX from "xlsx"

/**
 * 导出全部excel
 * @param {Array<{
*   表头: 内容,
* }>} json 文件内容
* @param {String} fileName 文件名
* @param {Number} chunkSize 分片大小 一个sheet最多显示多少条数据
* @param {Array} merges 合并单元格
* 示例: [{ s: { r: 0, c: 7 }, e: { r: 0, c: 8 } }] 表示合并单元格 H1 到 I1,
* s: 起始位置, r: 行号(数字从0开始), c: 列号(数字从0开始), e: 结束位置
* @returns
*/
export function exportFileAll(json, fileName, chunkSize, merges = []) {
 const wb = XLSX.utils.book_new();
 const chunkedData = [];
 if(chunkSize) {
   for (let i = 0; i < json.length; i += chunkSize) {
       chunkedData.push(json.slice(i, i + chunkSize));
   }
   for (let j = 0; j < chunkedData.length; j++) {
     let ws = XLSX.utils.json_to_sheet(chunkedData[j]);
     ws['!merges'] = merges;
     XLSX.utils.book_append_sheet(wb, ws);
   }
 } else {
   chunkedData.push(...json);
   let ws = XLSX.utils.json_to_sheet(chunkedData);
   ws['!merges'] = merges;
   XLSX.utils.book_append_sheet(wb, ws);
 }
 let wbout = XLSX.write(wb, {
   bookType: "xlsx",
   bookSST: false,
   type: "array",
 });
 try {
   FileSaver.saveAs(
     new Blob([wbout], {
       type: "application/octet-stream",
     }),
     fileName + ".xlsx"
   );
 } catch (e) {
   console.log(e);
 }
 return wbout;
}