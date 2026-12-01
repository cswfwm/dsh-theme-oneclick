# dsh-bundle-essentials

DSH 常用插件合集。一次安装，配套插件全部就位——不用再逐个添加、逐个配 config。

```bash
dsh plugin install dsh-bundle-essentials
```

或写进 profile 的 `package.json`：

```json
{
  "dependencies": {
    "dsh-bundle-essentials": "^1.0.0"
  },
  "dsh": {
    "profile": {
      "bundles": ["dsh-bundle-essentials"]
    }
  }
}
```

然后 `pnpm install`，重启 dsh。

## 包含什么

- **主题与外观** — 壁纸引擎接入
- **会话增强** — 实时压缩
- **工具链补丁** — 面板化配置

全部插件随本包一起更新，版本对齐，无需单独维护。

## 许可

MIT
