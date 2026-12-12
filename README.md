### 基础

此项目基于 [此项目](https://github.com/dmego/home.github.io) 开发

### 我修改了什么？

删掉了一些动画，然后给按钮加上了动态效果。

此外，添加了背景图的信息，比如标题啊，内容啊一些东西，和bing官网对齐了一下。

然后就是零零碎碎的东西懒得说了

顺便写了个极其丑陋的404

### 壁纸

首页从 `assets/img/wallpapers/` 随机选图，404 页面优先复用当前会话的壁纸。加载期间预留图片位置并透出页面底色，照片和署名在加载完成后显示。

新增壁纸时，将 JPG 文件加入 `assets/img/wallpapers/`，并在 `assets/json/wallpapers.js` 中添加对应的文件 ID、标题、简介、作者和许可。原始照片文件名可在 `assets/json/wallpaper-selection.json` 查阅。新增中文文案时，请同步更新本地 Noto Sans SC 字体子集。
