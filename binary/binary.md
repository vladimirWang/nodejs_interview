## 低难度
1. 什么是二进制？什么是字节？
2. 二进制、十进制、十六进制区别
> 二进制：以机器视角看待数据，电路只有高低电平两种状态：0 低、1 高，硬件天生只能存二进制
> 十进制：以人类视角看待数据，人体 10 根手指演化而来，硬件无法原生存储十进制
> 十六进制：以开发调试视角看待数据，二进制简写格式，1 个十六进制 = 4bit二进制，纯粹给程序员阅读、调试二进制用，内存里依然存二进制
> 一个十六进制有十六种取值可能，一个二进制取值可能有2^1种，四个二进制取值可能有2^4种
3. 一个字节多少位？
> 一个字节8个比特位
1. 图片 / 文件本质是什么数据？
> 靠文件格式告诉程序如何解析这个二进制数据，底层是二进制
2. Base64 作用是什么？
> 把不可直接传输的二进制数据，转换成纯 ASCII 字符串，方便在文本协议中安全传输
## 中难度
1. Node.js 中 Buffer 是什么？
> Buffer 是 Node.js 中专门用来处理二进制数据的缓冲区
> 它是一段固定长度的内存空间，用来存储图片、文件、网络传输的字节流等二进制数据
> 底层是堆外内存，不受 V8 垃圾回收限制
1. 如何将字符串转成 Buffer？
```js
// Buffer.from(string, encoding="utf8")
const str = "hello";
const buf = Buffer.from(str);
console.log(buf);
```
1. Buffer.from (str) 和 new Buffer (str) 区别
> new Buffer() 已废弃（不安全）, 现在统一用 Buffer.from()
1. 如何将二进制流转成字符串？
```js
// 字符串 → Buffer
const buf = Buffer.from('hello');
// Buffer → 字符串
const str = buf.toString('utf8');
```
1. 二进制与 Base64 互转
```js
// 字符串 → 二进制 Buffer
const buffer = Buffer.from('hello', 'utf8');
// Buffer（二进制） → Base64 字符串
const base64 = buffer.toString('base64');
console.log(base64); // 输出：aGVsbG8=

const base64Str = 'aGVsbG8=';
// Base64 → 二进制 Buffer
const buffer = Buffer.from(base64Str, 'base64');
// 转回普通字符串（可选）
const str = buffer.toString('utf8'); // hello
```
6. 如何读取二进制文件？
7. Base64 编码后数据会变大吗
> 会，变大 1/3
> 因为 3 字节二进制 → 4 字节 Base64。
## 高难度
1. 大文件分片上传原理
> 前端把大文件切成小片，传给后端，后端做blob拼接
1. 二进制协议与文本协议区别
> 文本协议：用可读 ASCII 字符串传输（HTTP1.1、JSON、HTTP 表单），肉眼可读、用换行 / 空格分隔字段。冗余大、体积大、解析慢
> 二进制协议：按固定字节位排布数据（Protobuf、TCP 自定义私有协议），紧凑无冗余，体积小、编解码更快、传输效率高
2. 如何计算文件 MD5 值？
3. 二进制数据序列化与反序列化
4. 如何高效处理海量二进制数据？
