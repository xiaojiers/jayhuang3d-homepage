# 发布 `jayhuang3d.cn`

## 1. 注册域名

已在腾讯云购买 `jayhuang3d.cn`，主页已发布到 `xiaojiers/jayhuang3d-homepage` 并绑定该域名。

## 2. 发布到 GitHub Pages

1. 新建一个公开 GitHub 仓库，例如 `jayhuang3d-homepage`。
2. 上传本目录中的 `index.html`、`notes.html`、`styles.css`、`script.js`、`CNAME` 和实际引用的六个素材：`favicon.svg`、`portrait-illustrated.webp`、`physical-world.webp`、`task-scene.webp`、`cooperation.webp`、`physical-assets.mp4`。
3. 在仓库的 **Settings → Pages** 中选择 `Deploy from a branch`、`main` 分支和 `/ (root)` 目录。
4. 等待 GitHub Pages 完成部署。绑定自定义域名后，默认 GitHub Pages 地址会跳转到自定义域名。

仓库中的 `CNAME` 已写入：

```text
jayhuang3d.cn
```

## 3. 在 DNSPod 配置解析

DNSPod 免费版限制同一主机记录的负载均衡数量。目前以下三条解析均已生效，GitHub Pages 对主域名和 `www` 的域名检查均已通过，HTTP 主页可访问：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `www` | CNAME | `xiaojiers.github.io` |

线路使用默认值，TTL 可设为 `600`。GitHub 官方推荐四条 A 记录以增加冗余；当前免费套餐保留两条即可提供访问，无需为此升级套餐。

GitHub Pages 已签发覆盖 `jayhuang3d.cn` 和 `www.jayhuang3d.cn` 的证书，并已开启 **Enforce HTTPS**。正式访问地址为 `https://jayhuang3d.cn/`，HTTP 访问会自动跳转到 HTTPS。

## 4. 发布前检查

- `jayhuang3d.cn` 和 `www.jayhuang3d.cn` 都能打开主页。
- GitHub Pages 的自定义域名显示为 `jayhuang3d.cn`。
- HTTPS 已开启，浏览器没有证书警告。
- 中文、英文、头像、研究图片和笔记链接均正常。
