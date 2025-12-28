// 仅存储一个计数变量，记录被加载的次数
let loadCount = 0;
const temp = { 1: 1 };

// 模块加载时执行（仅第一次 require 时执行）
loadCount += 1;
console.log("util-test 模块加载次数：", loadCount);

function add() {
  temp[1] += 1;
}

module.exports = { temp, add, loadCount };