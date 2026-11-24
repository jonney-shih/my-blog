# 我的心得笔记

纯静态网站,无需构建工具,免费托管在 GitHub Pages。

## 发新文章
```bash
node tools/posts.mjs new "文章标题"
```
编辑生成的 `posts/日期-标题.md`,然后 `git add . && git commit -m "新文章" && git push`,约一分钟后网站自动更新。
手机上也可以直接在 GitHub 网页/App 里新增 `posts/xxx.md`(文件开头保留 `---` 包裹的 title、date、summary、tags)。

## 首次部署
1. 在 GitHub 新建仓库,把本目录推上去(分支 `main`)。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. 之后每次 push 自动发布。

## 本地预览
```bash
node tools/posts.mjs index && python3 -m http.server 8000
```
