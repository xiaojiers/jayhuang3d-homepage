# 黄杰个人主页

参考 Jon Barron、Jiajun Wu 等真实研究者主页建立的个人网站。页面以个人介绍为先，包含研究兴趣、紧凑的成果列表、研究笔记目录与教育经历。当前采用轻松的个人手记风格：灰绿底色、青绿链接、适中字号与轻巧的图片反馈，支持中英文。

## 预览

可以直接打开 `index.html`。也可在此目录运行：

```powershell
node preview.mjs
```

访问 http://127.0.0.1:4318/?lang=zh 或 http://127.0.0.1:4318/?lang=en 。按 Ctrl+C 结束服务。

## 维护

- `index.html`：个人介绍、研究、成果、笔记目录、教育经历。
- `notes.html`：三篇研究笔记草稿的正文；每篇有稳定锚点。
- `styles.css`：阅读排版、桌面与手机布局、打印样式。
- `script.js`：语言切换、语言偏好与跨页参数，无内容显示动画。
- `assets/`：已有肖像、公开项目截图与演示视频。
- `DESIGN.md`：五个真实参考站点的调研结论与模板选择。
- `COPY.md`、`QA.md`：内容依据与验证记录。
- `AVATAR_PROMPT.md`：以本人照片为身份参考、以 Jon Barron 头像为风格参考的生成提示词。

中文直接写在 HTML 中，对应英文使用 `data-en` 属性。图片英文描述使用 `data-alt-en`，可访问名称使用 `data-aria-en`。无 JavaScript 时中文正文和所有链接仍可阅读。

笔记由项目资料整理，已明确标为草稿；发布前可改成自己的语气。当前预印本状态不代表会议录用；预计毕业时间不代表已经毕业。未公开手机号、内部项目、私人简历，也未生成不存在的社交账号或新闻。

当前头像使用本人提供的油画风格肖像，已清理右下角文字水印，保留人物和画作。`assets/portrait-illustrated.png` 是 1536×1536 的清理版原尺寸图片，首页使用压缩后的 768×768 `assets/portrait-illustrated.webp`，保持圆形展示，并提供中英文图片描述。旧证件照与临时姓名字标保留在本地素材目录，不需要随站点发布。

## 发布

无依赖、无构建步骤，可用于 GitHub Pages 等静态托管。只需发布 `index.html`、`notes.html`、`styles.css`、`script.js`、`CNAME` 与实际引用的 `assets/`。不应公开 `.taste-skill/` 和设计、文案、验收记录。自定义域名为 `jayhuang3d.cn`，发布步骤见 `DEPLOY.md`；完成部署和解析后再验证公开访问。

上一版保存在 `.taste-skill/previous/`。素材来源保存在 `.taste-skill/asset-sources.json`，属于本地工作记录。
