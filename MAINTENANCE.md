# 个人主页维护手册

- 正式主页：[中文](https://jayhuang3d.cn/) · [English](https://jayhuang3d.cn/?lang=en)
- 仓库：[xiaojiers/jayhuang3d-homepage](https://github.com/xiaojiers/jayhuang3d-homepage)
- 自动部署记录：[GitHub Actions](https://github.com/xiaojiers/jayhuang3d-homepage/actions)
- 域名、DNS 和证书：[DEPLOY.md](DEPLOY.md)

## 常见更新

| 要修改的内容 | 文件和位置 |
| --- | --- |
| 姓名、身份、介绍和联系方式 | `index.html` 的 `#about` 与页脚 |
| 研究兴趣和代表成果 | `index.html` 的 `#research` 与 `.publications` |
| 首页笔记入口 | `index.html` 的 `#notes` |
| 笔记目录与正文 | `notes.html` 的 `.reading-index` 与 `.note-article` |
| 教育经历 | `index.html` 的 `#education` |
| 样式与手机布局 | `styles.css` |
| 页面标题、描述与语言切换 | `script.js` 的 `setLanguage()` |
| 网站图片与视频 | `assets/` |

中文直接写在 HTML 内，对应英文写在 `data-en` 属性中。图片用 `alt` 和 `data-alt-en` 写中英文说明。语言切换会替换元素的文字内容，`data-en` 应放在纯文本元素上，链接和其他子元素各自保留。

```html
<p data-en="I am interested in 3D generation.">我对三维生成感兴趣。</p>
```

- **新增论文或项目**。复制 `.publications` 中一条 `<article class="publication">`，修改标题、作者角色、发表状态、论文及代码链接、缩略图和双语说明。填写实际图片尺寸。论文状态以可公开的信息为准。
- **新增笔记**。在 `notes.html` 新增一个 `.note-article`，设置唯一的 `id`，例如 `simulation-notes`。更新本页目录的 `#simulation-notes` 链接，以及首页的 `notes.html#simulation-notes` 链接。
- **更换头像**。目前使用 768 × 768 的 `assets/portrait-sketch.webp`。新图建议裁成正方形，预留头顶和肩部供圆形裁切。将新图放入 `assets/`，使用新文件名后在 `index.html` 中更新头像的 `src`、`alt`、`data-alt-en` 及尺寸。新文件名可避免头像缓存。
- **身份变化**。毕业或入职后同步更新简介、教育经历和页面描述。检查中英文两版。

## 本地预览与发布

在本地仓库的 `personal-homepage` 目录操作。更换电脑时可以从 GitHub 克隆仓库。编辑前先看本地状态并同步远端。

```powershell
git status --short --branch
git pull --ff-only origin main
```

直接用浏览器打开 `index.html` 即可预览。有 Python 时，可以在项目目录运行 `python -m http.server 4318 --bind 127.0.0.1`，用 <http://127.0.0.1:4318/?lang=zh> 和 <http://127.0.0.1:4318/?lang=en> 预览。也可在保留本地 `preview.mjs` 时运行 `node preview.mjs`。用 `Ctrl+C` 停止服务。

检查手机与桌面布局、图片、双语切换、笔记锚点和外部链接。然后按实际修改选择需要提交的文件。以下以更新论文列表及缩略图为例。

```powershell
git status --short
git diff
git add -- index.html assets/new-paper.webp
git diff --cached --stat
git diff --cached
git commit -m "Update selected research work"
git push origin main
```

GitHub Pages 从 `main` 根目录自动部署。到 [Actions](https://github.com/xiaojiers/jayhuang3d-homepage/actions) 确认最新部署成功，再打开正式站检查。如果部署完成后浏览器仍显示旧版，可用 `Ctrl+F5` 或无痕窗口确认。

仓库是公开的。只提交站点文件、实际公开的素材以及维护文档。原始照片、个人简历、内部资料、密钥和 `.taste-skill/` 保留在本机。

## 回退与故障排查

错误更新可用 `git log --oneline -10` 找到相应提交。处理好本地未提交的改动后，运行 `git revert <提交哈希>`，再执行 `git push origin main`。等部署成功后确认回退效果。

| 现象 | 排查位置 |
| --- | --- |
| 网站还是旧版 | 最新 GitHub 提交、Actions 部署、浏览器缓存 |
| 图片或视频无法打开 | 文件是否提交、路径与文件名大小写 |
| 中文正常、英文未更新 | 对应的 `data-en`、`data-alt-en` 或 `script.js` |
| 域名或证书异常 | [DEPLOY.md](DEPLOY.md) 中的 DNS 与 HTTPS 检查 |
