

[English](./README.md) | **中文**

## 介绍

vue-element-plus-admin 是一个基于 `element-plus` 免费开源的中后台模版。使用了最新的`vue3`，`vite`，`TypeScript`等主流技术开发，开箱即用的中后台前端解决方案，可以用来作为项目的启动模版，也可用于学习参考。并且时刻关注着最新技术动向，尽可能的第一时间更新。

vue-element-plus-admin 的定位是后台集成方案，不太适合当基础模板来进行二次开发。因为集成了很多你可能用不到的功能，会造成不少的代码冗余。如果你的项目不关注这方面的问题，也可以直接基于它进行二次开发。



## 特性

- **最新技术栈**：使用 Vue3/vite4 等前端前沿技术开发
- **TypeScript**: 应用程序级 JavaScript 的语言
- **主题**: 可配置的主题
- **国际化**：内置完善的国际化方案
- **自定义数据** 内置 Mock 数据方案
- **权限** 内置完善的动态路由权限生成方案
- **组件** 二次封装了多个常用的组件
- **示例** 内置丰富的示例


## 文档

获取代码
git clone 
安装依赖
cd vue-element-plus-admin
pnpm config set registry https://registry.npmmirror.com/
pnpm install

运行
pnpm run dev
打包
pnpm run build:pro

问题
1.集成到本地项目 本地启动运行可以看到设计器入口 
设计器是在开发环境提供辅助开发服务的，不是在线的
在线参考 https://gitee.com/newgateway/vtj/tree/master/lcdp

npm install -g lerna@latest pnpm@latest --registry=https://registry.npmmirror.com

2.关于下载依赖报错：error (ERR_INVALID_THIS)
pnpm升级到 8.3.1 ：
 npm install -g pnpm@8.3.1