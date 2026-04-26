# 嘉岚家居 JIALAN HOME 展示型网站

基于 **Vite + React + TypeScript + Tailwind CSS + Framer Motion** 的静态电商展示站，适用于热铁盒网页托管。

## 1. 安装依赖

```bash
npm install
```

## 2. 本地开发预览

```bash
npm run dev
```

启动后打开本地开发地址（通常为 `http://localhost:5173`）。

## 3. 打包构建

```bash
npm run build
```

构建完成后会生成 `dist/` 目录。

## 4. 部署到热铁盒网页托管

1. 执行 `npm run build` 生成 `dist` 文件夹。
2. 将 `dist` 文件夹内的**所有文件**上传到热铁盒网页托管。
3. 在热铁盒后台将 `index.html` 设置为入口文件。
4. 本项目使用静态资源相对路径（`base: './'`），适合静态托管环境直接部署。

## 5. 如何修改产品

产品数据位于：

- `src/data/products.ts`

可修改字段：

- `name`（产品名称）
- `category`（分类）
- `tags`（标签）
- `highlight`（卖点）
- `scenario`（适用场景）
- `specs`（规格）
- `customizable`（是否定制）
- `image`（占位图渐变）

## 6. 如何修改联系方式

请编辑 `src/App.tsx` 的“联系我们”模块，替换以下占位信息：

- 电话：`待填写`
- 邮箱：`待填写`
- 地址：`河北省邢台市，详细地址待填写`
- 微信二维码占位区域

---

## 特性说明

- 无登录/注册、无支付、无后端接口、无数据库
- 单页应用结构，适配静态托管
- 支持产品筛选/搜索、询价清单、复制询价文案
- 自定义尺寸计算器
- 响应式布局，支持 PC / 平板 / 手机
