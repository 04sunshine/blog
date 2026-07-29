import type { Article } from '@/types/blog';

export const articles: Article[] = [
  {
    id: 'getting-started-with-react',
    title: 'React 入门指南：从零开始构建现代前端',
    summary: '本文将带你从零开始学习 React，了解核心概念如组件、状态管理、生命周期等，并通过实战项目巩固知识。',
    content: `# React 入门指南：从零开始构建现代前端

## 为什么选择 React？

React 是目前最流行的前端框架之一，由 Facebook 开发和维护。它的组件化思想、虚拟 DOM 机制以及丰富的生态系统，使其成为构建现代 Web 应用的首选。

## 核心概念

### 1. 组件（Components）

React 的核心思想是组件化。每个组件都是独立、可复用的代码单元：

\`\`\`tsx
function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}
\`\`\`

### 2. 状态管理（State）

State 是组件内部的数据，当 state 变化时，组件会自动重新渲染：

\`\`\`tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      点击了 {count} 次
    </button>
  );
}
\`\`\`

### 3. Props

Props 是父组件传递给子组件的数据，类似于函数的参数：

\`\`\`tsx
function App() {
  return <Welcome name="小明" />;
}
\`\`\`

## 实战项目：Todo List

让我们通过一个简单的 Todo List 项目来巩固所学知识：

1. 创建项目结构
2. 设计组件架构
3. 实现添加、删除、标记完成功能
4. 加入本地存储持久化

> 💡 **提示**：学习编程最好的方式就是动手实践，不要只看理论！

## 下一步

- 学习 React Router 进行页面导航
- 了解 Context API 和 Redux 进行全局状态管理
- 探索 React Hooks 的更多用法
- 尝试 TypeScript + React 的组合

---

*Happy Coding! 🎉*
`,
    tags: ['React', '前端', '入门指南'],
    date: '2026-07-20',
    author: '博主',
  },
  {
    id: 'typescript-best-practices',
    title: 'TypeScript 最佳实践：写出更安全的代码',
    summary: 'TypeScript 为 JavaScript 添加了类型系统，让代码更安全、更易维护。本文分享在实际项目中的 TypeScript 最佳实践。',
    content: `# TypeScript 最佳实践：写出更安全的代码

## TypeScript 的价值

TypeScript 不仅仅是在 JavaScript 上加了类型标注，它改变了我们思考代码的方式：

- **编译时错误检测** — 在代码运行前就发现问题
- **更好的 IDE 支持** — 自动补全、重构、导航
- **代码自文档化** — 类型即文档

## 实用技巧

### 1. 使用 Discriminated Unions

\`\`\`typescript
type ApiResponse =
  | { status: 'success'; data: User[] }
  | { status: 'error'; message: string };

function handleResponse(res: ApiResponse) {
  if (res.status === 'success') {
    // TypeScript 知道这里有 data 属性
    console.log(res.data);
  } else {
    // TypeScript 知道这里有 message 属性
    console.error(res.message);
  }
}
\`\`\`

### 2. 善用 Utility Types

\`\`\`typescript
// Partial — 所有属性变为可选
type PartialUser = Partial<User>;

// Pick — 选取部分属性
type UserPreview = Pick<User, 'id' | 'name'>;

// Omit — 排除部分属性
type UserWithoutAge = Omit<User, 'age'>;
\`\`\`

### 3. 严格模式

在 \`tsconfig.json\` 中启用严格模式：

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
\`\`\`

## 常见误区

| 误区 | 正确做法 |
|------|---------|
| 大量使用 \`any\` | 用 \`unknown\` 替代 |
| 忽略 \`null\` / \`undefined\` | 使用可选链和空值合并 |
| 过度复杂的泛型 | 保持简单，必要时才用泛型 |

## 总结

TypeScript 是值得投入时间学习的工具。它让代码更健壮、让团队协作更顺畅、让重构更有信心。

---

*Type safely, code confidently! 💪*
`,
    tags: ['TypeScript', '前端', '最佳实践'],
    date: '2026-07-15',
    author: '博主',
  },
  {
    id: 'modern-css-techniques',
    title: '现代 CSS 技术：Grid、Flexbox 与容器查询',
    summary: 'CSS 在近几年经历了巨大变革，Grid、Flexbox、容器查询等新特性让布局变得前所未有地灵活。本文带你深入了解这些现代 CSS 技术。',
    content: `# 现代 CSS 技术：Grid、Flexbox 与容器查询

## CSS Grid：二维布局之王

CSS Grid 是最强大的布局系统，可以同时控制行和列：

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}
\`\`\`

### Grid 常用场景

- **卡片布局** — 自适应列数
- **全页布局** — header/sidebar/main/footer
- **仪表盘** — 复杂的数据面板

## Flexbox：一维布局利器

Flexbox 适合一维方向上的元素排列：

\`\`\`css
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

### Grid vs Flexbox 选择指南

| 场景 | 推荐 | 原因 |
|------|------|------|
| 导航栏 | Flexbox | 单行排列 |
| 卡片网格 | Grid | 二维排列 |
| 居中元素 | Flexbox | 简单快捷 |
| 复杂页面 | Grid | 行列同时控制 |

## 容器查询：组件级响应式

容器查询让组件根据自身容器大小响应，而不是整个视口：

\`\`\`css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 200px 1fr;
  }
}
\`\`\`

> 🎯 **核心价值**：组件可以在任何上下文中正确展示，不再依赖全局断点！

## 其他值得关注的新特性

- **\`:has()\` 选择器** — 终于有了"父选择器"
- **Cascade Layers** — 控制样式优先级
- **View Transitions API** — 平滑页面切换动画
- **\`color-mix()\`** — 动态颜色混合

---

*CSS is finally awesome! 🎨*
`,
    tags: ['CSS', '前端', '布局'],
    date: '2026-07-10',
    author: '博主',
  },
  {
    id: 'nodejs-performance',
    title: 'Node.js 性能优化：从瓶颈到飞快',
    summary: '性能优化是后端开发的核心技能。本文从实际案例出发，系统讲解 Node.js 性能分析方法和优化策略。',
    content: `# Node.js 性能优化：从瓶颈到飞快

## 找到瓶颈

优化的第一步是找到问题所在。不要凭感觉优化，要用数据说话。

### 工具推荐

1. **Chrome DevTools** — CPU Profile + Memory Snapshot
2. **clinic.js** — 生成火焰图和诊断报告
3. **Apache Bench** — HTTP 压力测试
4. **0x** — Flamegraph 生成

\`\`\`bash
# 使用 clinic.js 分析
npx clinic heuristics -- node server.js

# 压力测试
ab -n 1000 -c 100 http://localhost:3000/api/data
\`\`\`

## 优化策略

### 1. 异步非阻塞

Node.js 的核心优势是异步 I/O。确保所有 I/O 操作都是异步的：

\`\`\`javascript
// ❌ 同步读取文件
const data = fs.readFileSync(path);

// ✅ 异步读取文件
const data = await fs.promises.readFile(path);
\`\`\`

### 2. 缓存策略

\`\`\`javascript
const cache = new Map();

async function getData(key) {
  if (cache.has(key)) return cache.get(key);
  const data = await fetchData(key);
  cache.set(key, data);
  return data;
}
\`\`\`

### 3. 数据库优化

- 使用连接池
- 合理设计索引
- 避免 N+1 查询
- 使用批量操作

### 4. 内存管理

| 问题 | 解决方案 |
|------|---------|
| 内存泄漏 | 使用 WeakMap/WeakSet |
| 大对象 | 流式处理 |
| Buffer 滞留 | 及时释放引用 |

## 监控与告警

优化不是一次性的事情，需要持续监控：

- **APM 工具**：New Relic / PM2 Plus
- **自定义指标**：响应时间 P95、错误率
- **告警阈值**：超时 > 500ms 触发告警

---

*Measure first, optimize second! ⚡*
`,
    tags: ['Node.js', '后端', '性能优化'],
    date: '2026-07-05',
    author: '博主',
  },
  {
    id: 'docker-deployment',
    title: 'Docker 容器化部署：从开发到生产',
    summary: 'Docker 让应用的部署变得标准化和可重复。本文介绍 Docker 的核心概念、最佳实践以及生产环境部署策略。',
    content: `# Docker 容器化部署：从开发到生产

## Docker 核心概念

### 镜像（Image）

镜像是一个只读模板，包含了运行应用所需的一切：

\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

### 容器（Container）

容器是镜像的运行实例，轻量级、隔离、可移植。

### 多阶段构建

减小镜像大小的关键技巧：

\`\`\`dockerfile
# 构建阶段
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# 运行阶段 — 只保留构建产物
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production
CMD ["node", "dist/server.js"]
\`\`\`

## Docker Compose

多容器编排：

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - db
      - redis
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: myapp
  redis:
    image: redis:7-alpine
\`\`\`

## 生产部署最佳实践

1. ✅ 使用特定版本标签，不要用 \`latest\`
2. ✅ 非 root 用户运行容器
3. ✅ 设置健康检查
4. ✅ 限制资源使用
5. ✅ 使用 .dockerignore 排除无关文件

---

*Ship it! 🚢*
`,
    tags: ['Docker', '运维', '部署'],
    date: '2026-06-28',
    author: '博主',
  },
  {
    id: 'git-advanced',
    title: 'Git 高级技巧：超越 add 和 commit',
    summary: 'Git 不仅仅是 add 和 commit。本文分享一些高级 Git 技巧，帮你更高效地管理代码版本和团队协作。',
    content: `# Git 高级技巧：超越 add 和 commit

## 交互式 Rebase

整理提交历史，合并、重排、修改提交：

\`\`\`bash
git rebase -i HEAD~5
\`\`\`

在编辑器中你可以：
- **squash** — 合合多个提交为一个
- **reword** — 修改提交信息
- **drop** — 删除无用提交
- **edit** — 修改提交内容

## Git Stash 的妙用

\`\`\`bash
# 保存当前工作进度
git stash push -m "feature-x 半成品"

# 查看 stash 列表
git stash list

# 恢复并删除
git stash pop

# 恢复但保留（可以应用到多个分支）
git stash apply
\`\`\`

## Cherry-pick：精准摘取提交

\`\`\`bash
# 将某个提交应用到当前分支
git cherry-pick abc123

# 范围摘取
git cherry-pick abc123..def456
\`\`\`

## Bisect：自动定位 Bug 引入点

\`\`\`bash
git bisect start
git bisect bad          # 当前版本有问题
git bisect good v1.0    # v1.0 没问题
# Git 会自动二分查找，帮你找到问题提交
\`\`\`

## 实用别名配置

\`\`\`bash
# 在 ~/.gitconfig 中添加
[alias]
  lg = log --oneline --graph --decorate
  last = log -1 HEAD --stat
  unstage = reset HEAD --
  amend = commit --amend --no-edit
\`\`\`

---

*Git mastery = productivity boost! 🔧*
`,
    tags: ['Git', '工具', '开发效率'],
    date: '2026-06-20',
    author: '博主',
  },
];

// 获取所有标签及其文章数量
export function getAllTags(): { name: string; count: number }[] {
  const tagMap = new Map<string, number>();
  articles.forEach((article) => {
    article.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

// 根据标签获取文章
export function getArticlesByTag(tag: string): Article[] {
  return articles.filter((article) => article.tags.includes(tag));
}

// 根据 ID 获取文章
export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

// 格式化日期
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
