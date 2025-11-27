# HRMS Enterprise - Frontend

<div align="center">

![Vue.js](https://img.shields.io/badge/Vue.js-3.5.22-4FC08D?style=flat-square&logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.11-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-3.0.4-FFD859?style=flat-square&logo=pinia&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

企业人力资源管理系统前端应用 - 基于 Vue 3 + Vite 构建的现代化 Web 应用

[在线演示](#) · [报告问题](../../issues) · [功能建议](../../issues)

</div>

---

## 📑 目录

- [项目简介](#-项目简介)
- [核心特性](#-核心特性)
- [技术栈](#-技术栈)
- [快速开始](#-快速开始)
- [项目结构](#-项目结构)
- [开发指南](#-开发指南)
- [构建部署](#-构建部署)
- [代码规范](#-代码规范)
- [常见问题](#-常见问题)
- [贡献指南](#-贡献指南)

---

## 🎯 项目简介

HRMS Enterprise Frontend 是一个现代化的企业人力资源管理系统前端应用，采用 Vue 3 Composition API 和 Vite 构建工具开发。系统实现了基于角色的权限控制（RBAC），支持员工、经理、管理员三种角色，提供员工管理、请假审批、绩效评价、考勤打卡等核心 HR 功能。

### 设计理念

- **简洁至上**: 遵循"大道至简"的设计原则，界面清爽专业
- **用户体验**: 注重交互细节，提供流畅的用户体验
- **响应式设计**: 适配多种屏幕尺寸，支持桌面端和移动端
- **国际化支持**: 内置中英文双语切换功能
- **性能优化**: 采用按需加载、代码分割等优化策略

---

## ✨ 核心特性

### 🔐 权限管理
- **角色权限控制**: 基于 JWT 的三级权限体系（Admin/Manager/Employee）
- **路由守卫**: 自动验证用户登录状态和访问权限
- **动态菜单**: 根据用户角色动态渲染导航菜单

### 📊 业务功能
- **仪表盘**: 角色化数据展示，实时统计信息
- **员工管理**: 员工档案的增删改查（管理员权限）
- **请假管理**: 在线申请、审批流程
- **绩效管理**: 星级评分系统、历史记录查看
- **考勤管理**: 在线打卡、工时统计

### 🎨 UI/UX
- **表单验证**: 必填字段实时验证，错误高亮提示
- **响应式布局**: 适配不同设备和屏幕尺寸
- **加载状态**: 优雅的 Loading 和错误处理
- **主题系统**: 统一的设计语言和组件库

### 🌐 国际化
- **多语言支持**: 中英文一键切换
- **持久化存储**: 语言偏好自动保存
- **完整覆盖**: 所有 UI 文本均支持国际化

---

## 🛠 技术栈

### 核心框架
- **[Vue 3](https://vuejs.org/)** `^3.5.22` - 渐进式 JavaScript 框架
- **[Vite](https://vitejs.dev/)** `^7.1.11` - 下一代前端构建工具
- **[Vue Router](https://router.vuejs.org/)** `^4.6.3` - 官方路由管理器
- **[Pinia](https://pinia.vuejs.org/)** `^3.0.4` - 新一代状态管理库

### 工具库
- **[Axios](https://axios-http.com/)** `^1.13.2` - HTTP 客户端
- **[Vite Plugin Vue DevTools](https://github.com/vuejs/devtools-next)** `^8.0.3` - Vue 开发者工具

### 开发工具
- **[@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue)** `^6.0.1` - Vue 3 单文件组件支持
- **Node.js** `^20.19.0 || >=22.12.0` - JavaScript 运行时

---

## 🚀 快速开始

### 环境要求

确保你的开发环境满足以下要求：

```bash
node >= 20.19.0
pnpm >= 8.0.0  # 推荐使用 pnpm
```

### 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 开发模式

```bash
# 启动开发服务器
pnpm dev

# 服务将运行在 http://localhost:5173
```

### 构建生产版本

```bash
# 构建生产环境代码
pnpm build

# 预览生产构建
pnpm preview
```

---

## 📁 项目结构

```
frontend/
├── public/                 # 静态资源目录
├── src/
│   ├── assets/            # 资源文件
│   │   ├── base.css       # 基础样式（颜色、字体等）
│   │   ├── main.css       # 主样式文件
│   │   └── styles.css     # 组件样式库
│   │
│   ├── components/        # 组件目录
│   │   └── common/        # 通用组件
│   │       ├── FormInput.vue    # 表单输入组件
│   │       └── FormSelect.vue   # 表单选择组件
│   │
│   ├── layouts/           # 布局组件
│   │   └── MainLayout.vue       # 主布局（含导航）
│   │
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义和守卫
│   │
│   ├── stores/            # Pinia 状态管理
│   │   └── auth.js        # 认证状态管理
│   │
│   ├── utils/             # 工具函数
│   │   ├── api.js         # Axios 实例配置
│   │   └── i18n.js        # 国际化工具
│   │
│   ├── views/             # 页面组件
│   │   ├── AttendanceView.vue   # 考勤管理
│   │   ├── DashboardView.vue    # 仪表盘
│   │   ├── EmployeesView.vue    # 员工管理
│   │   ├── LeavesView.vue       # 请假管理
│   │   ├── LoginView.vue        # 登录页
│   │   ├── PerformanceView.vue  # 绩效管理
│   │   └── RegisterView.vue     # 注册页
│   │
│   ├── App.vue            # 根组件
│   └── main.js            # 应用入口
│
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── vite.config.js         # Vite 配置
└── README.md              # 项目文档
```

### 目录说明

| 目录/文件 | 说明 |
|----------|------|
| `src/assets/` | 静态资源，包括样式文件、图片等 |
| `src/components/` | 可复用的 Vue 组件 |
| `src/layouts/` | 页面布局组件 |
| `src/router/` | Vue Router 路由配置 |
| `src/stores/` | Pinia 状态管理 |
| `src/utils/` | 工具函数和辅助模块 |
| `src/views/` | 页面级组件 |
| `vite.config.js` | Vite 构建配置 |

---

## 💻 开发指南

### 状态管理

项目使用 Pinia 进行状态管理，主要的 store 包括：

#### Auth Store (`stores/auth.js`)

```javascript
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

// 用户信息
authStore.user          // 当前用户对象
authStore.token         // JWT Token
authStore.isAuthenticated  // 是否已登录

// 角色判断
authStore.isAdmin       // 是否为管理员
authStore.isManager     // 是否为经理
authStore.isEmployee    // 是否为员工

// 方法
await authStore.login(credentials)    // 登录
await authStore.register(userData)    // 注册
await authStore.fetchCurrentUser()    // 获取当前用户
authStore.logout()                    // 登出
```

### 路由配置

路由定义在 `src/router/index.js`，包含以下特性：

- **路由守卫**: 自动检查登录状态
- **权限控制**: 基于 meta 字段的访问控制
- **懒加载**: 按需加载页面组件

```javascript
// 路由示例
{
  path: '/employees',
  component: () => import('@/views/EmployeesView.vue'),
  meta: { requiresAuth: true }  // 需要登录
}
```

### API 调用

使用封装的 Axios 实例进行 API 调用：

```javascript
import api from '@/utils/api'

// GET 请求
const response = await api.get('/employees')

// POST 请求
const response = await api.post('/leaves', data)

// PUT 请求
const response = await api.put('/employees/1', data)

// DELETE 请求
const response = await api.delete('/employees/1')
```

### 国际化使用

```javascript
import { useI18n } from '@/utils/i18n'

const { t, locale, setLocale } = useI18n()

// 翻译文本
t('dashboard')  // 中文: "仪表盘", 英文: "Dashboard"

// 切换语言
setLocale('zh')  // 切换到中文
setLocale('en')  // 切换到英文

// 当前语言
console.log(locale.value)  // 'zh' 或 'en'
```

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 贡献流程

1. **Fork** 本仓库
2. **创建**特性分支 (`git checkout -b feature/AmazingFeature`)
3. **提交**更改 (`git commit -m 'feat: add some amazing feature'`)
4. **推送**到分支 (`git push origin feature/AmazingFeature`)
5. **提交** Pull Request

### 开发建议

- 遵循项目的代码规范
- 编写清晰的提交信息
- 添加必要的注释和文档
- 确保代码通过 ESLint 检查
- 测试你的更改

---

## 📄 许可证

本项目采用 [MIT](../../LICENSE) 许可证。

---

## 🙏 致谢

感谢以下开源项目：

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [Pinia](https://pinia.vuejs.org/) - Vue 状态管理库
- [Vue Router](https://router.vuejs.org/) - Vue 官方路由

---

## 📞 联系方式

- 项目地址: [GitHub Repository](../../)
- 问题反馈: [Issues](../../issues)
- 功能建议: [Discussions](../../discussions)

---

<div align="center">

**[⬆ 回到顶部](#hrms-enterprise---frontend)**

Made with ❤️ by HRMS Team

</div>
