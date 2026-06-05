## 低难度
1. Docker 核心三大概念是什么？
> image, container, repository
2. 写出启动一个 Nginx 容器并映射 80 端口的命令
### 方式一：不写dockerfile
```shell
docker run -d -p 2020:80 nginx
```
### 方式二： 用dockerfile
```dockerfile
FROM nginx:latest

COPY index.html /usr/share/nginx/html

EXPOSE 80
```
```shell
docker build -t mynginx .
docker run -d -p 2020:80 mynginx
```
1. 如何查看正在运行的容器？
2. Dockerfile 中 FROM、RUN、CMD 作用
3. 如何删除一个停止的容器？
## 中难度
1. 容器和虚拟机的核心区别
2. 如何将本地文件复制进 Docker 容器？
3. 什么是 Docker Compose？常用场景
4. 如何查看容器日志？如何实时追踪？
5. 如何构建一个最小化的 Node.js 镜像？
## 高难度
1. Docker 镜像分层原理是什么？
2. 如何优化 Docker 镜像体积与构建速度？
3. 容器跨主机通信方案
4. Docker 数据卷（Volume）原理与使用场景
5. 容器出现 OOM 如何排查？