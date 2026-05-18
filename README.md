# Configurable Resume Portfolio

这是一个可公开发布的静态个人网站模板。它包含个人主页、职业档案页和 A4 打印简历页，默认内容全部是虚构样例，不包含真实个人信息、联系方式、二维码或项目素材。

模板适合产品经理、产品负责人、设计负责人、工程负责人这类需要展示职业经历、项目方法论和可打印简历的人。页面使用纯 HTML、CSS 和少量原生 JavaScript，没有前端框架，部署成本很低。

## 页面

`src/portfolio.html` 是首页，用来展示个人定位、代表项目、方法论和联系方式。

`src/resume.html` 是职业档案页，用来展示更完整的经历、能力结构、教育认证和协作方式。

`src/resume-print.html` 是 A4 打印页，适合浏览器打印或另存为 PDF。

所有页面都读取同一个配置文件：`src/config/site-data.js`。修改这个文件，就能替换姓名、标题、项目、经历、技能、联系方式和页脚。

## 本地运行

```bash
npm run dev
```

打开浏览器访问：

```text
http://127.0.0.1:3000/portfolio.html
http://127.0.0.1:3000/resume.html
http://127.0.0.1:3000/resume-print.html
```

## 构建

```bash
npm run build
```

构建后会生成 `dist/`，可以把里面的文件部署到 GitHub Pages、Cloudflare Pages、Netlify、Vercel 或任何静态服务器。

## 自定义

主要改 `src/config/site-data.js`。默认数据是假的，可以直接替换成自己的内容。图片和图标可以放在 `src/assets/` 下，再在配置文件中引用。

如果只想公开这个模板，请不要把真实头像、二维码、手机号、邮箱、公司客户素材或内部项目截图放进仓库。

更详细的配置说明在 `docs/customization.md`。

## 部署建议

GitHub Pages 可以直接部署 `dist/`。Cloudflare Pages、Netlify 和 Vercel 可以把构建命令设为 `npm run build`，输出目录设为 `dist`。

## 许可证

MIT
