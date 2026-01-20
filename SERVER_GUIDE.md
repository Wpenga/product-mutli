# 开发服务器网络访问指南

## 使用 `--host` 参数暴露网络访问

### 命令格式

**直接运行 Vite：**
```bash
vite --host
```

**通过 npm scripts 运行：**
```bash
npm run dev -- --host
```

### 作用说明

- `--host` 参数会使 Vite 开发服务器监听所有网络接口，而不仅仅是本地回环地址 (localhost/127.0.0.1)
- 这样可以让同一网络内的其他设备（如手机、平板或其他电脑）通过你的 IP 地址访问开发服务器
- 运行后，Vite 会在控制台输出可用的网络地址，例如：
  ```
  Local: http://localhost:5173/
  Network: http://192.168.1.100:5173/
  ```

### 自定义端口（可选）

如果需要同时指定端口，可以使用 `--port` 参数：

```bash
vite --host --port 3000
```

或者通过 npm scripts：

```bash
npm run dev -- --host --port 3000
```

## 配置 package.json（可选）

如果需要永久启用 `--host` 参数，可以修改 package.json 中的 dev 脚本：

```json
"scripts": {
  "dev": "vite --host",
  "build": "vite build"
}
```

这样直接运行 `npm run dev` 就会自动暴露网络访问了。