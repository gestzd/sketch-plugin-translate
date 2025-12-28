import sketch from 'sketch'
const { temp, add, loadCount } = require('./util-test')
const { UI } = sketch
function afun() {
  console.log("=== 缓存测试 ===");
  console.log("模块加载次数：", loadCount); // 若缓存生效，多次执行仍为 1
  console.log("当前 temp[1]：", temp[1]);
  add();
  console.log("累加后 temp[1]：", temp[1]);
  UI.message(`加载次数：${loadCount} | temp[1]：${temp[1]-1}→${temp[1]}`);
}
function another(){
  console.log("another function")
}
module.exports={afun,another}