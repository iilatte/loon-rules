# loon-rules

Loon 在线规则, 给 Muse 用, 手机和电脑共用一份。
这个仓库只列地址 / 网站, 不定走哪个节点。

## 订阅

Loon > 规则 > 右上角 + > 远程规则, 粘贴:

```
https://raw.githubusercontent.com/iilatte/loon-rules/main/Muse.lsr, policy=<你的代理组>, tag=Muse, enabled=true
```

把 `policy=` 换成你 Loon 里的代理组名, 走日本、韩国还是美国由你选。
Loon 会定期自动拉取, 更新后不用重新导入。

建议, 仅供参考:
- 美国: Muse / Meta 服务器主要在美国, 通常最顺, 建议首选
- 日本 / 韩国: 从中国过去延迟低, 美国不稳时可作备选

## 分流

在中国境内:

- 走代理: Muse.lsr 里的 muse.ai / meta.ai / meta.com / facebook.com / fbcdn.net 等, 海外服务, 直连打不开
- 走直连: LAN, CN REGION (Loon 里已有的两个, 保持开启), 局域网 + 国内 App, 直连最快
- 兜底 Final: 代理, 没匹配到的海外流量走代理, 不直连失败

## 文件

- `Muse.lsr` - Muse 专用, 全是走代理的域名
