# 发布 `jayhuang3d.cn`

## 1. 注册域名

已在腾讯云购买 `jayhuang3d.cn`。购买截图显示域名处于命名审核中，发布时需在腾讯云确认审核状态。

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

在 DNSPod 添加以下记录：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `xiaojiers.github.io` |

GitHub Pages 显示域名验证通过后，勾选 **Enforce HTTPS**。DNS 生效可能需要几分钟到数小时。

## 4. 发布前检查

- `jayhuang3d.cn` 和 `www.jayhuang3d.cn` 都能打开主页。
- GitHub Pages 的自定义域名显示为 `jayhuang3d.cn`。
- HTTPS 已开启，浏览器没有证书警告。
- 中文、英文、头像、研究图片和笔记链接均正常。
