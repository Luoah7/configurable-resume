# Customization Guide

这个模板的内容集中在 `src/config/site-data.js`。页面渲染脚本会读取 `window.RESUME_SITE_CONFIG`，再把数据填进首页、职业档案页和打印简历页。

常用字段如下：

`profile` 控制姓名、标题、简介、邮箱、电话、城市和社交链接。

`hero` 控制首页首屏文案。

`metrics` 控制首页的关键数字。

`capabilities` 控制能力卡片。

`projects` 控制代表项目。

`timeline` 控制职业经历。

`skills` 控制技能分组，打印简历页也会复用它。

`education` 和 `certifications` 控制教育背景和证书。

修改配置后运行 `npm run dev` 预览。打印简历页建议用浏览器打印预览检查页数。
