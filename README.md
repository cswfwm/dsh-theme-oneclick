# dsh-theme-oneclick

DSH 主题一键安装包。装一次，壁纸引擎、主题配色、界面美化全部就位，不用再逐个找插件、逐个配 config。

## 安装

```bash
dsh plugin install dsh-theme-oneclick
```

或者写进 profile 的 `package.json`：

```json
{
  "dependencies": {
    "dsh-theme-oneclick": "^1.0.0"
  },
  "dsh": {
    "profile": {
      "bundles": ["dsh-theme-oneclick"]
    }
  }
}
```

然后执行 `pnpm install`，重启 dsh 即可。

## 包含什么

- **壁纸引擎** — 动态壁纸接入，支持图库轮播
- **主题配色** — 深浅色自动适配，跟随系统
- **界面美化** — 圆角、间距、字体统一
- **会话增强** — 长对话自动压缩，不卡顿

所有组件随本包一起更新，版本对齐，不需要单独维护。

## 常见问题

**装完没变化？** 重启 dsh 后刷新浏览器（Ctrl+Shift+R）清除缓存。

**想要更多主题？** 打开设置 → 插件面板，里面可以继续添加。

## 许可

MIT
