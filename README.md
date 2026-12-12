### 基础

此项目基于 [此项目](https://github.com/dmego/home.github.io) 开发

### 我修改了什么？

删掉了一些动画，然后给按钮加上了动态效果。

此外，添加了背景图的信息，比如标题啊，内容啊一些东西，和bing官网对齐了一下。

然后就是零零碎碎的东西懒得说了

顺便写了个极其丑陋的404

### 壁纸

页面从本地候选图中随机挑选；404 优先使用当前会话里的同一张图。候选图及其署名在 `assets/json/wallpaper-selection.json`，由维基共享资源图片 API 提供缩略图。修改候选后用 Node.js 20+ 运行 `node assets/js/wallpapers.js`，也可以在 GitHub Actions 手动运行 **Update curated wallpapers**。新增标题或署名时，请同步更新本地 Noto Sans SC 子集字符。
