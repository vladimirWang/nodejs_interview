## 低难度（基础必问）
1. 简述 CommonJS 和 ES Module 的区别
2. 写一段代码：用 fs 读取文件（异步 / 非阻塞）
3. Node.js 中 process.nextTick 和 Promise 谁先执行？
```js
console.log('同步代码1');

Promise.resolve().then(() => {
  console.log('Promise.then');
});

process.nextTick(() => {
  console.log('process.nextTick');
});

console.log('同步代码2');
/*
结果：
  同步代码1
  同步代码2
  process.nextTick
  Promise.then
*/ 
```
4. 如何启动一个监听 3000 端口的 HTTP 服务？
```shell
# 功能验证代码 test.sh
resp=$(curl http://127.0.0.1:5050)
echo "${resp}"
```
```js
import { createServer } from "http";

const server = createServer((req, res) => {
  console.log("res: ", res.send, res.write);
  res.write("hello");
  res.end();
});

server.listen(5050);
````
5. 什么是阻塞 I/O？什么是非阻塞 I/O？
## 中难度（实战 + 原理）
1. 完整描述 Node.js 事件循环执行顺序（6 个阶段）
2. setTimeout、Promise、process.nextTick 执行顺序
3. 如何避免 Node.js 回调地狱？（至少 3 种方案）
4. 什么是 Stream？适用场景是什么？
stream特点
> Stream 是基于缓冲区。边读边写，流式处理，低内存占用，内部基于事件驱动（data/end/error/drain）
stream使用场景
大文件下载，大文件上传， tail解析日志，http代理服务，上游请求直接pipe下游响应
5. 如何处理 Node.js 中的未捕获异常？
## 高难度（字节深度面）
为什么说 Node.js 是单线程但能高并发？
如何排查 Node.js 内存泄漏？
什么是 Cluster 模式？为什么要使用？
事件循环中 timers 阶段和 poll 阶段的作用
如何优化 Node.js 服务性能？（CPU / 内存 / I/O）
