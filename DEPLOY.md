# 域名与 GitHub Pages 配置

个人主页使用腾讯云注册的 `jayhuang3d.cn`，由 DNSPod 解析，GitHub Pages 托管。日常内容更新见 [维护手册](MAINTENANCE.md)。

## GitHub Pages

| 配置项 | 当前值 |
| --- | --- |
| 仓库 | `xiaojiers/jayhuang3d-homepage` |
| Source | `Deploy from a branch` |
| Branch / Folder | `main` / `/ (root)` |
| Custom domain | `jayhuang3d.cn` |
| Enforce HTTPS | 已开启 |

仓库根目录的 `CNAME` 内容为 `jayhuang3d.cn`。恢复部署时检查该文件以及 [Pages 设置](https://github.com/xiaojiers/jayhuang3d-homepage/settings/pages)。

## DNSPod

进入 [DNSPod 控制台](https://console.cloud.tencent.com/cns)，选择 `jayhuang3d.cn`。现有记录使用默认线路，TTL 为 600 秒。

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `www` | CNAME | `xiaojiers.github.io` |

当前两条 A 记录已通过 Pages 验证。GitHub 推荐四条 A 记录来增加冗余，DNSPod 免费版若提示数量限制，保留上述生效配置即可。

```powershell
Resolve-DnsName jayhuang3d.cn -Type A
Resolve-DnsName www.jayhuang3d.cn -Type CNAME
```

## HTTPS 与访问故障

GitHub Pages 自动签发并续期 TLS 证书。首次绑定后，`Enforce HTTPS` 最长可能等 24 小时才可用。2026 年 12 月 8 日已验证主域名 HTTPS 正常，且 HTTP 与 `www` 入口均跳转到正式地址。

```powershell
curl.exe -I https://jayhuang3d.cn/
curl.exe -I http://jayhuang3d.cn/
curl.exe -I https://www.jayhuang3d.cn/
```

如果出现 `NET::ERR_CERT_COMMON_NAME_INVALID`，且浏览器显示收到 `*.github.io` 的证书，先检查 Pages 中的 DNS 检查和证书状态。DNS 通过后，等待专属证书签发。如果签发持续卡住，可按 GitHub 的说明，在 Pages 设置移除自定义域名后立即重新保存 `jayhuang3d.cn`，重启证书申请。此操作可能短暂影响访问，并自动产生 `CNAME` 相关提交。完成后同步本地仓库，确认 `Enforce HTTPS` 已开启。

域名到期日和续费状态在 [腾讯云域名控制台](https://console.cloud.tencent.com/domain) 查看。

- [GitHub Pages 自定义域名配置](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages HTTPS 与证书问题](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
