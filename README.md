THIS IS THE personal homepage. Thanks to Professor Weidi Xie of Shanghai Jiao Tong University.

## 如何更新网站 / How to update

所有页面共用 `stylesheet.css`（样式）和 `site.js`（手机菜单、图片放大）。不依赖任何外部字体或 CDN，国内访问更快。

- **学生照片**：放到 `images/team/`，文件名为英文名小写、用短横线连接，例如 `Wei Liu` → `images/team/wei-liu.jpg`（建议正方形，≥300×300）。没有照片时自动显示姓名首字母。
- **新增学生**：在 `team.html` 中复制一个 `<div class="card member">…</div>` 块，修改姓名、首字母（`data-initials`）和年份。
- **团建 / 实验照片**：放到 `images/gallery/`，文件名对应 `team.html` 中的 `activity-1.jpg … activity-6.jpg`、`lab-1.jpg … lab-5.jpg`。上传后占位框自动变成照片；修改 `<figcaption>` 更换说明文字。
- **新增论文**：在 `research.html` 中复制一个 `<article class="card pub">…</article>` 块到对应年份下。缩略图放在 `images/thumbs/`（宽约 720px 的 jpg 即可），`data-tags` 决定筛选分类。
- **新闻**：在 `index.html` 的 News 列表最上方加一条 `<li class="news-item">`，并把 `is-new` 移到最新一条。
