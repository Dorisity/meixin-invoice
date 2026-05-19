## 项目信息

**项目名称**: 美心AI-OCR发票匹配系统
**线上地址**: https://maxims-ocr-invoice-matching.netlify.app
**本地地址**: http://localhost:5173

## 已创建的页面

| 路由 | 页面 | 功能描述 |
|------|------|----------|
| `/` | 工作台 | 聚合所有待处理任务，展示核心KPI指标、今日统计、近期发票列表 |
| `/inbox` | 发票收件箱 | 6种状态标签页、筛选条件、发票列表、详情弹窗、导出 |
| `/processing/classify` | 待分类 | AI猜测分类+置信度+怀疑原因+字段级置信度+人工确认+批量操作 |
| `/processing/correction` | 待纠错 | 字段级置信度评分+所有字段可编辑+行项目可编辑+低置信度红/橙高亮 |
| `/processing/match` | 待匹配 | 三栏布局（影像+发票只读数据+PO/GRN）+差异高亮+4种决策 |
| `/processing/approval` | 待审批 | 异常审批+三方匹配摘要+意见+附件+批准/拒绝 |
| `/posting/pending` | 待过账 | D365过账失败发票+错误详情+重试/修复/手动过账弹窗 |
| `/posting/soa` | SOA对账 | 上传SOA+对账结果+差异明细+确认无差异 |
| `/non-po` | 非PO发票处理 | 字段级置信度+所有字段可编辑+科目映射+门店选择+批量确认 |
| `/archive/query` | 发票查询 | 多条件搜索+发票详情弹窗 |
| `/archive/reports` | 报表中心 | 发票处理监控+异常分析+未付PO监控+SOA报告（含Recharts图表） |
| `/archive/audit` | 审计追踪 | 操作日志+多维度筛选 |
| `/settings/supplier` | 供应商信息管理 | D365同步+内联编辑+模板关联 |
| `/settings/match-rules` | 匹配规则配置 | 基础配置+规则引擎（拖拽排序+AND/OR条件+规则预览+规则测试） |
| `/settings/users` | 用户与权限管理 | LDAP同步+角色权限管理 |
| `/settings/market-rules` | 市场规则配置 | 5个东南亚市场+必填字段配置 |
| `/settings/risk` | 风险控制设置 | 自动过账阈值+高风险审批+信用票据+抽样审计 |
| `/settings/datasource` | 数据源配置管理 | 4种数据源类型+连接测试 |
| `/settings/exception-routing` | 异常路由设置 | 异常类型→目标队列+审批要求 |
| `/settings/integration` | 集成监控 | API健康状态+失败队列+重试 |
| `/settings/sla` | SLA规则配置 | SLA规则+执行记录+合规率统计 |
| `/ai-training/review-records` | 待复核修正记录 | 修正记录+批量添加训练集 |
| `/ai-training/knowledge-base` | 知识库版本 | 版本对比+回滚 |
| `/ai-training/model-training` | 模型训练触发 | 训练模拟+精度对比 |
| `/ai-training/chat-workflow` | 对话式工作流 | 对话配置+预览 |

## 技术栈

- **框架**: React 19 + TypeScript
- **构建工具**: Vite 8
- **样式**: Tailwind CSS 4
- **路由**: React Router DOM 7
- **图表**: Recharts 3
- **图标**: Lucide React
- **拖拽**: @dnd-kit/core + @dnd-kit/sortable
- **工具**: clsx + tailwind-merge
- **部署**: Netlify
- **代码规范**: ESLint + Prettier

## 项目结构

meixin-invoice/
├── public/
│   └── _redirects                # SPA路由重定向（Netlify）
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── mainlayout.tsx    # 主布局（侧边栏 + 内容区）
│   │       └── sidebar.tsx       # 侧边栏导航（白色背景、红色激活态、悬停提示）
│   ├── pages/
│   │   ├── dashboard/
│   │   │   ├── index.tsx         # 工作台主页面
│   │   │   └── components/
│   │   │       ├── kpicard.tsx          # KPI指标卡片（图标+数字垂直居中）
│   │   │       ├── todaystats.tsx       # 今日统计卡片
│   │   │       ├── welcomebanner.tsx    # 欢迎横幅
│   │   │       └── RecentInvoiceList.tsx # 近期发票列表
│   │   ├── inbox/
│   │   │   ├── index.tsx         # 发票收件箱主页面
│   │   │   └── components/
│   │   │       ├── InboxTabs.tsx         # 6种状态标签页
│   │   │       ├── FilterBar.tsx         # 筛选条件栏
│   │   │       ├── InvoiceTable.tsx      # 发票数据表格
│   │   │       └── InvoiceDetailModal.tsx # 发票详情弹窗
│   │   ├── processing/
│   │   │   ├── index.tsx         # PO发票处理路由
│   │   │   └── components/
│   │   │       ├── ClassifyTab.tsx     # 待分类（AI猜测+字段级置信度+怀疑原因）
│   │   │       ├── CorrectionTab.tsx   # 待纠错（字段级置信度+全字段可编辑+低置信度高亮）
│   │   │       ├── MatchTab.tsx        # 待匹配（三栏只读+差异高亮+4种决策）
│   │   │       └── ApprovalTab.tsx     # 待审批（异常审批+三方匹配摘要）
│   │   ├── posting/
│   │   │   ├── index.tsx         # 过账与对账路由
│   │   │   └── components/
│   │   │       ├── PendingPostingTab.tsx # 待过账（错误详情+重试+手动过账弹窗）
│   │   │       ├── NonPoTab.tsx         # 非PO发票（字段级置信度+全字段可编辑）
│   │   │       └── SoaTab.tsx           # SOA对账（上传+差异明细）
│   │   ├── non-po/
│   │   │   └── index.tsx         # 非PO发票处理独立页面入口
│   │   ├── archive/
│   │   │   ├── index.tsx         # 档案与报表路由
│   │   │   └── components/
│   │   │       ├── QueryTab.tsx        # 发票查询
│   │   │       ├── ReportsTab.tsx      # 报表中心（处理监控+异常分析+未付PO+SOA报告）
│   │   │       └── AuditTab.tsx        # 审计追踪
│   │   ├── settings/
│   │   │   ├── index.tsx         # 系统配置路由
│   │   │   └── components/
│   │   │       ├── SupplierTab.tsx          # 供应商信息管理
│   │   │       ├── MatchRulesTab.tsx        # 匹配规则+规则引擎（拖拽排序）
│   │   │       ├── UsersTab.tsx             # 用户与权限管理
│   │   │       ├── MarketRulesTab.tsx       # 市场规则配置
│   │   │       ├── RiskControlTab.tsx       # 风险控制设置
│   │   │       ├── DataSourceTab.tsx        # 数据源配置管理
│   │   │       ├── ExceptionRoutingTab.tsx  # 异常路由设置
│   │   │       ├── IntegrationTab.tsx       # 集成监控
│   │   │       └── SlaConfigTab.tsx         # SLA规则配置
│   │   └── ai-training/
│   │       ├── index.tsx         # AI训练路由
│   │       └── components/
│   │           ├── ReviewRecordsTab.tsx  # 待复核修正记录
│   │           ├── KnowledgeBaseTab.tsx  # 知识库版本
│   │           ├── ModelTrainingTab.tsx  # 模型训练触发
│   │           └── ChatWorkflowTab.tsx   # 对话式工作流
│   ├── mock/
│   │   ├── dashboard.ts         # 模拟数据（KPI、统计、发票、菜单+描述）
│   │   ├── inbox.ts             # 模拟数据（收件箱）
│   │   ├── processing.ts        # 模拟数据（分类/纠错/匹配/审批+字段置信度）
│   │   ├── posting.ts           # 模拟数据（过账/非PO+字段置信度/SOA）
│   │   ├── archive.ts           # 模拟数据（查询/报表/审计）
│   │   ├── settings.ts          # 模拟数据（供应商/规则/用户/市场/风险/SLA等）
│   │   └── aiTraining.ts        # 模拟数据（复核/知识库/训练/对话）
│   ├── types/
│   │   └── index.ts             # TypeScript 类型定义（含字段级置信度类型、侧边栏描述）
│   ├── utils/
│   │   └── cn.ts                # clsx + tailwind-merge 工具函数
│   ├── App.tsx                  # 路由配置
│   ├── main.tsx                 # 入口文件
│   └── index.css                # 全局样式 + Tailwind 主题变量
├── netlify.toml                 # Netlify 构建配置
├── index.html
├── package.json
└── vite.config.ts

## 启动项目

npm install
npm run dev

## 部署

npm run build
npx netlify deploy --prod --dir=dist

## 开发规范

核心原则
1. 优先使用 TypeScript（严格模式）
2. 优先函数式 + hooks 写法
3. 组件单一职责，单个文件不超过 300–400 行
4. UI 优先可复用原子组件
5. 状态管理：优先 useState/useReducer，必要时引入外部库
6. 样式优先 Tailwind CSS
7. 代码风格遵循 ESLint + Prettier
8. 工具函数/hooks 必须写 JSDoc/TSDoc 注释

文件命名
- 组件文件：PascalCase.tsx
- hooks 文件：camelCase.ts
- 工具函数：camelCase.ts
- 常量：UPPER_SNAKE_CASE

组件规范
- 所有组件必须导出 Props 类型
- 动态 className 使用 clsx 或 cva
- 副作用放在 useEffect 中
- 自定义 hooks 以 use 开头

色彩体系
- 主色：胭脂红 #B01F33，用于侧边栏激活态、关键按钮、强调元素
- 功能色：主色延伸色，统一用于成功/警告/错误/链接
- 中性色：浅灰 #F3F4F6，用于页面背景、边框
- 颜色总数不超过 4 种

性能红线
- 列表渲染必须加稳定的 key（不用 index）
- 图片必须设置宽高
- 禁止直接操作 DOM，用 ref

UI 规范
- 页面内容区统一使用 p-6 内边距
- 短文本标签（badge/tag）使用 whitespace-nowrap 防止换行
- 页面标题已移除，模块介绍通过侧边栏悬停提示展示
- KPI 卡片图标与数字垂直居中
- 界面语言统一使用中文

## 模块开发进度

| 模块 | 状态 | 说明 |
|------|------|------|
| ✅ 工作台 | 已完成 | KPI卡片（居中）、今日统计、近期发票列表 |
| ✅ 发票收件箱 | 已完成 | 6种状态标签页、筛选、列表、详情弹窗、导出 |
| ✅ PO发票处理 | 已完成 | 待分类（AI猜测+字段级置信度+怀疑原因）、待纠错（字段级置信度+全字段可编辑+低置信度高亮）、待匹配（三栏只读+差异高亮）、待审批 |
| ✅ 过账与对账 | 已完成 | 待过账（手动过账弹窗+二次确认）、SOA对账 |
| ✅ 非PO发票处理 | 已完成 | 独立菜单、字段级置信度+全字段可编辑+科目映射+门店选择 |
| ✅ 档案与报表 | 已完成 | 发票查询、报表中心（处理监控+异常分析+未付PO+SOA报告含Recharts图表）、审计追踪 |
| ✅ 系统配置 | 已完成 | 供应商、匹配规则+规则引擎（拖拽）、用户权限、市场规则、风险控制、数据源、异常路由、集成监控、SLA配置 |
| ✅ AI训练 | 已完成 | 复核修正记录、知识库版本、模型训练、对话式工作流 |
