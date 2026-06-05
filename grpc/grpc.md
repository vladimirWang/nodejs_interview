## 低难度
1. gRPC vs HTTP 对比
> gRPC 基于 HTTP/2 多路复用，一个连接并发无数请求。HTTP/1.1 队头阻塞，连接无法复用
> 序列化用 Protocol Buffers，体积比 JSON 小 30%~80%
> 用 .proto 文件定义接口、参数、返回值,不会出现：字段缺失、类型错误、参数不匹配
> http实现流很麻烦， gRPC 服务端流一行代码搞定