# Cursor 插件

面向主流开发者工具、框架和 SaaS 产品的官方 Cursor 插件。每个插件都是仓库根目录下的独立目录，配有自己的 `.cursor-plugin/plugin.json` 清单文件。

## 插件列表

| `name` | 插件 | 作者 | 分类 | `description`（来自插件市场） |
|:-------|:-------|:-------|:---------|:-------------------------------------|
| `teaching` | [Teaching](teaching/) | Cursor | 实用工具 | 技能映射、练习计划与学习复盘。 |
| `continual-learning` | [Continual Learning](continual-learning/) | Eric Zakariasson | 开发工具 | 以对话记录为驱动，仅用高信息量要点，为 AGENTS.md 做增量记忆更新。 |
| `cursor-team-kit` | [Cursor Team Kit](cursor-team-kit/) | Eric Zakariasson | 开发工具 | 面向 CI、代码评审、发布、本地自动化与验证的团队内部工作流。 |
| `thermos` | [Thermos](thermos/) | Cursor | 开发工具 | 热核级分支评审：深入的安全性与正确性审计、严格的代码质量标准、并行子代理、thermos 编排，以及可选的可合并 PR 流程。 |
| `create-plugin` | [Create Plugin](create-plugin/) | Cursor | 开发工具 | 为新的代理插件生成脚手架并完成校验。 |
| `ralph-loop` | [Ralph Loop](ralph-loop/) | Cursor | 开发工具 | 使用 Ralph Wiggum 技巧实现的迭代式自指 AI 循环。 |
| `agent-compatibility` | [Agent Compatibility](agent-compatibility/) | Cursor | 开发工具 | 基于 CLI 的仓库兼容性扫描，以及对照实际情况审核启动、校验和文档的代理。 |
| `cli-for-agent` | [CLI for Agents](cli-for-agent/) | Eric Zakariasson | 开发工具 | 设计可供编码代理稳定运行的 CLI 的模式：参数标志、带示例的帮助信息、流水线、错误处理、幂等性与试运行（dry-run）。 |
| `pr-review-canvas` | [PR Review Canvas](pr-review-canvas/) | Cursor | 开发工具 | 将 PR 变更差异渲染为按重要性分组的评审画布。 |
| `docs-canvas` | [Docs Canvas](docs-canvas/) | Cursor | 开发工具 | 将文档渲染为可导航的画布。 |
| `cursor-sdk` | [Cursor SDK](cursor-sdk/) | Cursor | 开发工具 | 使用 TypeScript SDK 构建应用、脚本与自动化流程。 |
| `origin-apps` | [Origin Apps](origin-apps/) | Cursor | 开发工具 | 基于 Cursor Origin API 进行开发的技能。先获取线上最新规范，再遵循 Origin 规则处理凭证、权限范围、Webhook、分页与错误。包含一项用于规划现有 GitHub App 移植的技能。 |
| `orchestrate` | [Orchestrate](orchestrate/) | Cursor | 开发工具 | 将大型任务拆分给并行的云端代理执行，配备规划者、执行者、验证者以及结构化交接机制。 |
| `pstack` | [pstack](pstack/) | Lauren Tan | 开发工具 | 想跑得快，先扎得深。pstack 帮你用更少的代码写出更高质量的程序，并提供可放心并行执行的严谨代理工作流。 |
| `dyl-stack` | [dyl-stack](dyl-stack/) | Dylan Gattey | 开发工具 | 在 pstack 之上融入 Dylan 的代理风格：追根因而非对症打补丁，先讲算法再谈设计，交付精简且经过验证，PR 评审可一次粘贴看完，并配有视觉评判器实现 Figma 到 UI 的转换。 |
| `advisor` | [Advisor](advisor/) | Cursor | 开发工具 | 在做出重大决策、遇到卡住的问题以及宣布完成之前，先咨询更强的模型。 |
| `grok-voice` | [Grok Voice](grok-voice/) | Eric Zakariasson | 开发工具 | 为应用接入 Grok 语音：实时语音对话、语音转文字听写、文字转语音朗读，以及针对语音会话、以日志驱动的修复循环。 |
| `gmail` | [Gmail](third_party/gmail/) | Cursor | 效率工具 | 搜索、阅读、起草和管理邮件。 |
| `google-drive` | [Google Drive](third_party/google-drive/) | Cursor | 效率工具 | 搜索、阅读、创建和分享文件。 |
| `google-calendar` | [Google Calendar](third_party/google-calendar/) | Cursor | 效率工具 | 搜索日程并安排会议。 |
| `google-docs` | [Google Docs](third_party/google-docs/) | Cursor | 效率工具 | 阅读、创建和编辑文档。 |
| `google-sheets` | [Google Sheets](third_party/google-sheets/) | Cursor | 效率工具 | 读取、写入和追加表格数据。 |
| `google-slides` | [Google Slides](third_party/google-slides/) | Cursor | 效率工具 | 创建、编辑和渲染演示文稿。 |
| `google-ads` | [Google Ads](third_party/google-ads/) | Cursor | 集成 | 输出广告系列报告、研究关键词，并在预览后执行变更。 |
| `google-analytics` | [Google Analytics](third_party/google-analytics/) | Cursor | 集成 | 运行 GA4 报告并管理资源配置。 |
| `google-search-console` | [Google Search Console](third_party/google-search-console/) | Cursor | 集成 | 查询搜索表现、检查 URL 并管理站点地图。 |
| `gong` | [Gong](third_party/gong/) | Cursor | 集成 | 获取客户账户摘要、交易洞察与通话简报。 |
| `salesforce` | [Salesforce](third_party/salesforce/) | Cursor | 集成 | 在你的组织中查询、创建和更新记录。 |
| `salesforce-headless-360` | [Salesforce (Headless 360, Beta)](third_party/salesforce-headless-360/) | Cursor | 集成 | 在 Salesforce 中管理记录、用户和组织配置。 |
| `playwright` | [Playwright](third_party/playwright/) | Cursor | 集成 | 在真实浏览器中导航、点击、截图和测试。 |
| `github` | [GitHub](third_party/github/) | Cursor | 集成 | 管理仓库、议题、拉取请求和 Actions。 |
| `ashby` | [Ashby](third_party/ashby/) | Cursor | 集成 | 搜索候选人、准备面试并管理招聘流程任务。 |
| `hubspot` | [HubSpot](third_party/hubspot/) | Cursor | 集成 | 搜索和更新联系人、公司、交易与工单。 |
| `intercom` | [Intercom](third_party/intercom/) | Cursor | 集成 | 搜索对话、联系人和帮助中心文章。 |
| `zoom` | [Zoom](third_party/zoom/) | Cursor | 集成 | 搜索会议、获取转写记录，并处理 Zoom Docs。 |
| `x` | [X](third_party/x/) | Cursor | 集成 | 搜索帖子、阅读时间线、获取趋势、探索 Spaces 与社区，管理列表和书签，使用 X Chat，安排 X 通话，以及管理直播。 |
| `clay` | [Clay](third_party/clay/) | Cursor | 集成 | 补全人物与公司信息，运行 AI 调研代理。 |
| `circleback` | [Circleback](third_party/circleback/) | Cursor | 集成 | 搜索会议、转写记录、待办事项和邮件。 |
| `docusign` | [Docusign](third_party/docusign/) | Cursor | 集成 | 管理信封、模板、工作流和协议。 |
| `navan` | [Navan](third_party/navan/) | Cursor | 集成 | 查询报销、差旅预订、政策和卡片。 |
| `profound` | [Profound](third_party/profound/) | Cursor | 集成 | 追踪 AI 可见度、情感倾向和引用情况。 |
| `juicebox` | [Juicebox](third_party/juicebox/) | Cursor | 集成 | 查询招聘分析、候选名单和寻源代理。 |
| `outreach` | [Outreach](third_party/outreach/) | Cursor | 集成 | 搜索跟进序列、潜在客户和 Kaia 会议。 |
| `amplemarket` | [Amplemarket](third_party/amplemarket/) | Cursor | 集成 | 搜索人物和公司、补全线索信息、运行跟进序列。 |
| `klaviyo` | [Klaviyo](third_party/klaviyo/) | Cursor | 集成 | 管理用户档案、分群、广告系列和自动化流程。 |
| `customer-io` | [Customer.io](third_party/customer-io/) | Cursor | 集成 | 搭建活动、管理分群并查询用户。 |
| `mailerlite` | [MailerLite](third_party/mailerlite/) | Cursor | 集成 | 管理订阅者、分组、活动和自动化流程。 |
| `brevo` | [Brevo](third_party/brevo/) | Cursor | 集成 | 管理联系人、邮件与短信活动，以及 CRM 交易。 |
| `typeform` | [Typeform](third_party/typeform/) | Cursor | 集成 | 创建表单、分析回复并管理联系人。 |
| `jotform` | [Jotform](third_party/jotform/) | Cursor | 集成 | 创建和编辑表单，并读取提交结果。 |
| `semrush` | [Semrush](third_party/semrush/) | Cursor | 集成 | 研究关键词、反向链接、流量和竞争对手。 |
| `ahrefs` | [Ahrefs](third_party/ahrefs/) | Cursor | 集成 | 研究关键词、反向链接、排名和网站健康状况。 |
| `godaddy` | [GoDaddy](third_party/godaddy/) | Cursor | 集成 | 构思域名并查询是否可注册。 |
| `upwork` | [Upwork](third_party/upwork/) | Cursor | 集成 | 搜索人才、发布职位并管理合同。 |
| `workable` | [Workable](third_party/workable/) | Cursor | 集成 | 搜索候选人、推进招聘流程并管理人事记录。 |
| `brex` | [Brex](third_party/brex/) | Cursor | 集成 | 查询报销、小票、账单、卡片和差旅。 |
| `todoist` | [Todoist](third_party/todoist/) | Cursor | 集成 | 创建、查找和完成任务与项目。 |
| `calendly` | [Calendly](third_party/calendly/) | Cursor | 集成 | 查询可用时间，并完成预约、取消或改期。 |
| `smartsheet` | [Smartsheet](third_party/smartsheet/) | Cursor | 集成 | 查询和更新表单、行和工作区。 |
| `wrike` | [Wrike](third_party/wrike/) | Cursor | 集成 | 搜索项目、创建任务并发表评论。 |
| `coda` | [Coda](third_party/coda/) | Cursor | 集成 | 搜索文档、读取页面并更新表格。 |
| `guru` | [Guru](third_party/guru/) | Cursor | 集成 | 搜索公司知识并起草经过核实的答案。 |
| `fireflies` | [Fireflies](third_party/fireflies/) | Cursor | 集成 | 搜索会议转写记录、摘要和待办事项。 |
| `otter` | [Otter.ai](third_party/otter/) | Cursor | 集成 | 搜索会议历史并获取完整转写记录。 |
| `fathom` | [Fathom](third_party/fathom/) | Cursor | 集成 | 搜索会议并获取转写记录和摘要。 |
| `craft` | [Craft](third_party/craft/) | Cursor | 集成 | 搜索、创建和更新文档与日常笔记。 |
| `mem` | [Mem](third_party/mem/) | Cursor | 集成 | 采集、搜索和整理笔记与合集。 |
| `readwise` | [Readwise](third_party/readwise/) | Cursor | 集成 | 搜索高亮标注和 Reader 文档，保存文章。 |
| `similarweb` | [Similarweb](third_party/similarweb/) | Cursor | 集成 | 分析网站流量、受众和竞争对手。 |
| `xero` | [Xero](third_party/xero/) | Cursor | 集成 | 读写发票、联系人、报表和薪资数据。 |
| `x-ads` | [X Ads](third_party/x-ads/) | Cursor | 集成 | 管理广告系列、创建广告、追踪转化并获取效果统计。 |
| `meta-ads` | [Meta Ads](third_party/meta-ads/) | Cursor | 集成 | 管理广告系列、广告、受众和目录，并获取效果洞察。 |
| `attio` | [Attio](third_party/attio/) | Cursor | 集成 | 搜索和更新 CRM 记录、列表、笔记和任务。 |
| `hunter` | [Hunter](third_party/hunter/) | Cursor | 集成 | 查找并验证邮箱、发掘公司并保存线索。 |
| `stable` | [Stable](third_party/stable/) | Cursor | 集成 | 查找邮件、阅读扫描文档，并调用 Stable API 接口。 |
| `gamma` | [Gamma](third_party/gamma/) | Cursor | 集成 | 生成演示文稿、文档和网页。 |
| `teams` | [Teams](third_party/teams/) | Cursor | 效率工具 | 搜索、阅读和发送 Microsoft Teams 聊天消息与频道消息。 |
| `sharepoint` | [SharePoint](third_party/sharepoint/) | Cursor | 效率工具 | 搜索和阅读 Microsoft SharePoint 网站、文档库、文件和列表。 |
| `power-bi` | [Power BI](third_party/power-bi/) | Cursor | 集成 | 浏览 Microsoft Power BI 工作区并渲染报表页面。 |
| `finance` | [Finance](third_party/finance/) | Cursor | 集成 | 安全关联你的账户，让 Grok 协助解答有关支出、订阅、余额和投资的问题。 |
| `webull` | [Webull](third_party/webull/) | Cursor | 集成 | 查看账户、持仓、订单、自选列表和行情数据。 |
| `sp-global` | [S&P Global](third_party/sp-global/) | Cursor | 集成 | 查询 S&P Capital IQ 的财务数据、价格和电话会议记录。 |
| `interactive-brokers` | [Interactive Brokers](third_party/interactive-brokers/) | Cursor | 集成 | 查看持仓、余额和盈亏，并起草交易指令。 |
| `meltwater` | [Meltwater](third_party/meltwater/) | Cursor | 集成 | 搜索媒体和社交提及，并获取分析数据。 |
| `daloopa` | [Daloopa](third_party/daloopa/) | Cursor | 集成 | 获取附有来源链接的基本面数据、KPI、公告和价格。 |
| `pitchbook` | [PitchBook](third_party/pitchbook/) | Cursor | 集成 | 调研非上市公司、交易、投资者和基金。 |
| `excalidraw` | [Excalidraw](third_party/excalidraw/) | Cursor | 集成 | 在对话中绘制并导出手绘风格图表。 |
| `google-cloud-bigquery` | [Google Cloud BigQuery](third_party/google-cloud-bigquery/) | Cursor | 集成 | 浏览数据集和表，并运行 SQL 查询。 |
| `statsig` | [Statsig](third_party/statsig/) | Cursor | 集成 | 查看和管理功能开关、实验、动态配置与指标。 |
| `robinhood` | [Robinhood](third_party/robinhood/) | Cursor | 集成 | 查看投资组合、持仓、订单、自选列表和行情数据，并在 Robinhood Agentic 账户中进行交易。 |
| `coinbase` | [Coinbase](third_party/coinbase/) | Cursor | 集成 | 查询余额、获取报价，并预览或执行交易。 |
| `etoro-trading` | [eToro Trading](third_party/etoro-trading/) | Cursor | 集成 | 查看 eToro 投资组合、余额、持仓和自选列表，研究交易标的和交易员，并准备和执行交易。 |
| `x-money` | [X Money](third_party/x-money/) | Cursor | 集成 | 使用 X Money Card，向 X 上的用户转账，管理财务、查看余额并浏览交易历史。 |
| `shopify-store` | [Shopify](third_party/shopify-store/) | Cursor | 集成 | 关联你的 Shopify 商店，让 Grok 解答有关产品、订单、客户、库存和销售的问题。 |
| `quickbooks-online` | [Intuit QuickBooks](third_party/quickbooks-online/) | Cursor | 财务与法务 | QuickBooks 与 Grok Bot 协作，帮助你管理企业财务、加快回款，并由按计划运行的机器人推进关键业务任务。通过利润表、现金流量表、资产负债表、应收应付账龄报表，以及按客户和产品划分的销售情况，了解企业经营状况；还可将你的利润、收入和支出与所在地区的同类企业进行对比。创建、发送并跟进发票和报价单，设置定期发票，发送付款链接（美国和加拿大）。管理客户、产品和员工，查看工资单，并预览下一次薪资发放。可将 CSV 中的交易记录直接导入 QuickBooks，并获取有关 QuickBooks Capital 融资的解答。 |
| `workday` | [Workday](third_party/workday/) | Cursor | 集成 | 在 Workday 中查询员工、组织、休假、薪资和招聘数据。 |
| `whatsapp-business` | [WhatsApp Business](third_party/whatsapp-business/) | Cursor | 集成 | 在 WhatsApp Business 中发送消息，并管理模板、联系人和电话号码。 |
| `zoho-crm` | [Zoho CRM](third_party/zoho-crm/) | Cursor | 集成 | 处理 Zoho CRM 中的线索、联系人、客户账户、交易及其他记录。 |
| `zoho-desk` | [Zoho Desk](third_party/zoho-desk/) | Cursor | 集成 | 处理 Zoho Desk 中的工单、联系人、任务和知识库文章。 |
| `zoho-books` | [Zoho Books](third_party/zoho-books/) | Cursor | 集成 | 处理 Zoho Books 中的联系人、发票、报价单和商品。 |
| `business-central` | [Microsoft Dynamics 365 Business Central](third_party/business-central/) | Cursor | 集成 | 处理 Business Central 中的客户、供应商、商品、销售与采购单据以及总账。 |
| `sap-s4hana-cloud` | [SAP S/4HANA Cloud](third_party/sap-s4hana-cloud/) | Cursor | 集成 | 处理 SAP S/4HANA Cloud 中的业务伙伴、产品、销售与采购订单、供应商发票和分录行项目。 |
| `square` | [Square](third_party/square/) | Cursor | 集成 | 处理支付、订单、商品目录、客户和发票。 |
| `tailscale` | [Tailscale](third_party/tailscale/) | Cursor | 集成 | 让 Grok Bot 能够访问你私有 Tailscale 网络上的 MCP 服务器：可连接你自己的 tailnet，或由团队管理员开启的团队公司 tailnet，每位成员使用自己的设备。 |
| `highlevel` | [HighLevel](third_party/highlevel/) | Cursor | 集成 | 处理联系人、对话、商机、日历和支付。 |
| `finary` | [Finary](third_party/finary/) | Cursor | 集成 | 读取净资产、账户、持仓、支出和预算。 |
| `tiktok-for-business` | [TikTok for Business](third_party/tiktok-for-business/) | Cursor | 集成 | 管理 TikTok 广告系列、广告组、广告、受众、创意素材和报告。 |
| `gusto` | [Gusto](third_party/gusto/) | Cursor | 集成 | 处理薪资、正式员工、外包人员、休假和报表。 |
| `gopuff` | [Gopuff](third_party/gopuff/) | Cursor | 集成 | 通过 Gopuff 官方 MCP 服务器，在 Grok Bot 中使用 Gopuff。用你的 Gopuff 账户登录；登录流程由 Gopuff 处理，你的搜索、购物车和订单都会在该账户下提交到 Gopuff，因此下单后的扣费和配送都与普通 Gopuff 订单一致。 |
| `databricks-genie` | [Databricks Genie](third_party/databricks-genie/) | Cursor | 集成 | 用自然语言向 Databricks Genie 提问，了解工作区中的数据。 |
| `lark` | [Lark](third_party/lark/) | Cursor | 集成 | 搜索、创建和更新 Lark Suite 文档，并读取 Lark 消息和群组。 |
| `lark-base` | [Lark Base](third_party/lark-base/) | Cursor | 集成 | 读取和更新 Lark Base 中的数据表、字段、视图和记录。 |
| `feishu` | [Feishu](third_party/feishu/) | Cursor | 集成 | 搜索、创建和更新飞书文档，并读取飞书消息和群组。 |
| `vanta` | [Vanta](third_party/vanta/) | Cursor | 集成 | 在 Vanta 中查询合规测试、控制项、框架、风险和漏洞并完成整改。 |
| `ringcentral-phone` | [RingCentral Phone](third_party/ringcentral-phone/) | Cursor | 集成 | 查看通话记录、AI 通话笔记、短信、语音信箱和传真，并发送短信。 |
| `ringcentral-chat` | [RingCentral Chat](third_party/ringcentral-chat/) | Cursor | 集成 | 查看团队聊天和帖子、发送消息，并管理团队、任务和笔记。 |
| `servicenow` | [ServiceNow](third_party/servicenow/) | Cursor | 集成 | 调用管理员在 ServiceNow 实例上发布的工具。 |
| `rippling` | [Rippling](third_party/rippling/) | Cursor | 集成 | 在 Rippling 中查询人员、休假和公司政策，提交休假申请并起草入职流程。 |
| `onepay` | [OnePay](third_party/onepay/) | Cursor | 集成 | 访问你的 OnePay 账户：余额、交易、信贷、先买后付、投资、加密货币和奖励。 |
| `questrade` | [Questrade](third_party/questrade/) | Cursor | 集成 | 读取 Questrade 投资组合，获取实时行情，并讨论潜在交易。 |
| `tesla` | [Tesla](third_party/tesla/) | Cursor | 集成 | 读取你的 Tesla 车辆和能源站点信息，并在你确认后发送指令。 |
| `uber-courier` | [Uber Courier](third_party/uber-courier/) | Cursor | 集成 | 通过你的 Uber 账户获取报价、预约、追踪和取消包裹配送。 |
| `fitmetrics` | [FitMetrics](third_party/fitmetrics/) | Cursor | 集成 | 查看 Trainerize 客户和打卡记录，并更新饮食宏量营养素、消息和训练计划。 |
| `mixpanel` | [Mixpanel](third_party/mixpanel/) | Cursor | 集成 | 在 Mixpanel 中查询事件、漏斗、路径和留存率，并管理看板、用户分群、实验和功能开关。 |
| `metricool` | [Metricool](third_party/metricool/) | Cursor | 集成 | 规划和发布社交帖子，获取指标和报告，并在你的多个 Metricool 品牌间管理收件箱、评论和广告。 |
| `eight-sleep` | [Eight Sleep](third_party/eight-sleep/) | Cursor | 集成 | 关联你的 Eight Sleep 账户，查看睡眠评分、睡眠阶段和心率指标，检查 Pod 状态和温度设置，并管理闹钟以及你这一侧的 Pod 设置；每一项变更都需经你确认。 |
| `netsuite` | [NetSuite](third_party/netsuite/) | Cursor | 集成 | 处理 NetSuite 中的记录、报表、已保存搜索和 SuiteQL 查询。 |
| `front` | [Front](third_party/front/) | Cursor | 集成 | 搜索对话、起草和发送回复，并管理标签、任务和收件箱。 |
| `paypal` | [PayPal](third_party/paypal/) | Cursor | 集成 | 处理 PayPal 中的发票、订单、退款、订阅、争议和交易。 |
| `engine` | [Engine](third_party/engine/) | Cursor | 集成 | 在 Engine 中搜索和预订酒店、缩短或取消住宿，并查看支持工单。 |
| `squarespace` | [Squarespace](third_party/squarespace/) | Cursor | 集成 | 在 Squarespace 上构思企业名称，并查询域名可用性、定价和结算链接。 |
| `runta` | [Runta](third_party/runta/) | Cursor | 集成 | 在 Runta 中创建和运行持久化代理运行时，发布端口，并管理出口流量、检查点和镜像。 |
| `hospitable` | [Hospitable](third_party/hospitable/) | Cursor | 集成 | 在 Hospitable 中管理短租房源、预订、日历、客人消息、任务、打款和房东对账单。 |
| `close` | [Close](third_party/close/) | Cursor | 集成 | 在 Close 中搜索和更新线索、联系人、商机、任务和对话。 |
| `factset` | [FactSet](third_party/factset/) | Cursor | 集成 | 查询 FactSet 的基本面数据、价格、盈利预测、股权结构和公司数据。 |
| `redo` | [Redo](third_party/redo/) | Cursor | 集成 | 在 Redo 中查询订单和客户、创建并处理退货、处理支持工单、审核营销活动和自动化流程、管理履约和库存，并生成分析报表。 |
| `strava` | [Strava](third_party/strava/) | Cursor | 集成 | 关联你的 Strava 账户，让 Grok 读取你的运动记录、统计数据和运动员资料，以解答有关训练的问题。你将共享个人资料和运动数据，包括私密活动。访问为只读权限，你可随时在 Strava 的“我的应用”设置中解除关联。 |
| `expensify` | [Expensify](third_party/expensify/) | Cursor | 集成 | 关联你的 Expensify 账户，让 Grok 搜索报销、报表、小票和发票，以解答有关支出的问题。你将共享你的账户本就可见的 Expensify 数据。访问为只读权限，你可随时撤销授权。 |
| `rillet` | [Rillet](third_party/rillet/) | Cursor | 集成 | 在 Rillet 中查询财务报表，并管理客户、发票、账单、合同和供应商。 |
| `item` | [Item](third_party/item/) | Cursor | 集成 | 搜索、创建和更新 CRM 联系人、公司和自定义对象，运行已保存视图，管理列表、笔记和任务，并就客户数据咨询 Item 助手。 |
| `hq` | [HQ](third_party/hq/) | Cursor | 集成 | 读取和采集公司知识、项目、政策、文件和技能，向同事和机器人发送消息，并在 HQ by Indigo 中调用受管控的集成。 |
| `createos` | [CreateOS](third_party/createos/) | Cursor | 集成 | 在 NodeOps CreateOS 上部署和管理项目、环境、部署、域名、日志、定时任务、安全扫描、模板和沙箱。 |
| `fiscal-ai` | [Fiscal.ai](third_party/fiscal-ai/) | Cursor | 集成 | 从 Fiscal.ai 获取附有来源链接的财务数据、公告、财务比率、价格、分部数据、KPI、股权结构、基金信函和新闻。 |
| `lmty` | [LMTY](third_party/lmty/) | Cursor | 集成 | 查看你所追踪的竞争对手、竞品情报报告、变更日志、证据、社交提及和市场动态，并浏览 LMTY 公开的 Markets、事件时间线以及公司、产品和人物档案。 |
| `sabre-developer-hub` | [Sabre Developer Hub](third_party/sabre-developer-hub/) | Cursor | 集成 | 搜索和阅读 Sabre Developer Hub 中的文档、OpenAPI 规范，以及 Sabre 发布的用于旅行 API、SDK 和产品合集的代理技能。 |
| `freshbooks` | [FreshBooks](third_party/freshbooks/) | Cursor | 财务与法务 | 管理发票、客户、支出、账单、工时记录和会计报表。 |
| `campfire` | [Campfire](third_party/campfire/) | Cursor | 财务与法务 | 获取财务报表、分类账、应收应付、收入确认和结账状态，并就账务向 Ember 提问。 |
| `easyship` | [Easyship](third_party/easyship/) | Cursor | 集成 | 在 550 多家快递公司间比价，创建运单、购买面单、预约取件、追踪包裹并查看物流分析。 |
| `jobber` | [Jobber](third_party/jobber/) | Cursor | 集成 | 查询客户、报价单、工单、上门服务和发票，并创建客户、需求和报价单。 |

作者信息与各插件 `plugin.json` 中的 `author.name` 一致（Cursor 在清单中列示为 `plugins@cursor.com`）。

## 仓库结构

这是一个多插件的插件市场仓库。根目录下的 `.cursor-plugin/marketplace.json` 列出全部插件，每个插件都有自己的清单文件：

```
plugins/
├── .cursor-plugin/
│   └── marketplace.json       # 插件市场清单（列出全部插件）
├── plugin-name/
│   ├── .cursor-plugin/
│   │   └── plugin.json        # 单个插件的清单文件
│   ├── skills/                # 代理技能（带 frontmatter 的 SKILL.md）
│   ├── rules/                 # Cursor 规则（.mdc 文件）
│   ├── mcp.json               # MCP 服务器定义
│   ├── README.md
│   ├── CHANGELOG.md
│   └── LICENSE
└── ...
```

## 许可证

MIT
