## 低难度
1. 如何创建一个 Express 路由？

```js
import express from 'express'
const userRouter = express.Router()

userRouter.get("/", (req, res) => {
  res.json({
    "data": ['mike', 'john']
  })
})

const app = express()

app.use('/user', userRouter)
```
2. 如何获取 GET/POST 参数？
3. 什么是中间件？
4. 如何设置跨域（CORS）？
5. 如何返回 JSON 数据？
## 中难度
1. 中间件执行顺序原理
2. 错误处理中间件如何写？
3. 如何使用 Express 连接数据库
4. 什么是路由拆分？如何组织项目结构
5. 如何实现文件上传？
## 高难度
1. Express 源码核心原理：中间件栈模型
2. 高并发下 Express 性能瓶颈与优化
3. 如何实现权限中间件（JWT 鉴权）
4. 如何防止接口被攻击（XSS、CSRF）
5. 大型 Express 项目架构设计
