THIS IS THE personal homepage. Thanks to Professor Weidi Xie of Shanghai Jiao Tong University.

## 如何更新网站 / How to update

所有页面共用 `stylesheet.css`（样式）和 `site.js`（手机菜单、图片放大）。不依赖任何外部字体或 CDN，国内访问更快。

- **学生照片**：放到 `images/team/`，文件名为英文名小写、用短横线连接，例如 `Wei Liu` → `images/team/wei-liu.jpg`（建议正方形，≥300×300）。没有照片时自动显示姓名首字母。
- **新增学生**：在 `team.html` 中复制一个 `<div class="card member">…</div>` 块，修改姓名、首字母（`data-initials`）和年份。
- **团建 / 实验照片**：原图放到 `images/gallery/`，再放一张宽约 960px 的同名缩略图到 `images/gallery/thumbs/`，然后在 `team.html` 里复制一个 `<figure>` 块，改文件名和 `<figcaption>` 说明文字。点击照片可放大。
- **修改样式后**：把各页面里 `stylesheet.css?v=2` / `site.js?v=2` 的数字加一，避免访客浏览器用旧缓存导致页面错乱。
- **新增论文**：在 `research.html` 中复制一个 `<article class="card pub">…</article>` 块到对应年份下。缩略图放在 `images/thumbs/`（宽约 720px 的 jpg 即可），`data-tags` 决定筛选分类。
- **新闻**：在 `index.html` 的 News 列表最上方加一条 `<li class="news-item">`，并把 `is-new` 移到最新一条。
