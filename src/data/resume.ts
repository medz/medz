import type { Locale } from './site';

type LocalizedText = Record<Locale, string>;

type ResumeHighlight = {
  label?: string;
  url?: string;
  body: LocalizedText;
  reference?: { label: LocalizedText; url: string };
};

type ResumeGroup = {
  title?: LocalizedText;
  highlights: ResumeHighlight[];
};

type ResumeJob = {
  organization: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  url?: string;
  note?: LocalizedText;
  groups: ResumeGroup[];
};

type Resume = {
  summary: LocalizedText;
  experience: ResumeJob[];
  projects: { name: string; url: string; description: LocalizedText }[];
  skills: { label: LocalizedText; value: string }[];
};

export const resume: Resume = {
  summary: {
    en: 'Full-stack engineer with over a decade of experience, from PHP community software to engineering leadership. Recent work spans multilingual media platforms, large data migrations, and AI model gateways, alongside open-source tooling for the Dart ecosystem.',
    zh: '十余年全栈开发经验，从 PHP 社区产品做到技术总监。近年专注多语言内容平台、大规模数据迁移与 AI 模型网关，同时维护多个 Dart 生态开源项目。',
  },
  experience: [
    {
      organization: { en: 'PANONY / PANews', zh: 'PANONY / PANews' },
      role: { en: 'Software Engineer · Remote', zh: '软件工程师 · 远程' },
      period: { en: '2025 – Present', zh: '2025 – 至今' },
      url: 'https://www.panewslab.com',
      note: {
        en: 'Contributed to PAData charts, site localization, and project administration on the original platform in 2024. Joined full-time in 2025.',
        zh: '2024 年参与旧平台的 PAData 行情图表、官网多语言与项目管理后台开发，2025 年全职加入。',
      },
      groups: [
        {
          title: { en: 'PANews multilingual media platform', zh: 'PANews 多语言媒体平台' },
          highlights: [
            {
              body: {
                en: 'Built the new Nuxt site and Nitro backend from scratch, powering articles, news briefs, columns, a creator portal, and AI search, while keeping the original site, Go APIs, and editorial console running in parallel.',
                zh: '从零搭建新版 Nuxt 官网与 Nitro 服务端，承载文章、快讯、专栏、创作者中心和 AI 搜索；建设期间并行维护旧官网、Go API 与编辑后台。',
              },
            },
            {
              body: {
                en: 'Migrated articles, columns, tags, and events from MySQL to PostgreSQL. Phased the cutover using interim data sync, a unified API, and compatibility endpoints for older app versions.',
                zh: '将旧 MySQL 的文章、专栏、标签和活动等数据迁至 PostgreSQL。通过过渡期数据同步、统一 API 和旧 App 兼容接口，分阶段切换新旧系统。',
              },
            },
            {
              body: {
                en: 'Delivered translation review in five languages, Markdown editing, approval, and scheduled publishing across the editorial console, content API, and site. Migrated published content while preserving HTML endpoints for older clients.',
                zh: '贯通编辑后台、内容 API 与读者页面，交付五语言译文审校、Markdown 编辑工作台、稿件审核和定时发布。在线迁移存量正文和译文，保留旧客户端依赖的 HTML 接口。',
              },
            },
            {
              body: {
                en: 'Rebuilt article keyword search, filtering, and pagination on a resumable index-sync pipeline.',
                zh: '重建站内文章搜索的关键词检索、筛选和分页，索引同步支持断点续传。',
              },
            },
            {
              body: {
                en: 'Supported the iOS move to native Swift APIs and SwiftUI, and standardized client-version metadata on Android API requests.',
                zh: '参与 iOS 原生 Swift API 迁移与 SwiftUI 改造，统一 Android API 请求的客户端版本标识。',
              },
            },
          ],
        },
        {
          title: { en: 'News collection and production', zh: '资讯采集与内容生产' },
          highlights: [
            {
              label: 'PANews Automation',
              body: {
                en: 'Built an automated publishing pipeline for market data, exchange announcements, overnight news, and U.S. equities, covering drafting, CMS delivery, publication receipts, and failure recovery. Reworked newsflash deduplication with source-evidence checks and batched draft comparison.',
                zh: '创建自动出稿系统，将行情、交易所公告、隔夜要闻和美股资讯接入稿件生产，贯通 CMS 投递、发布回执与失败恢复；重构快讯查重，引入来源证据核验和候选稿件批量比对。',
              },
            },
            {
              label: 'PANews Agent Toolkit',
              url: 'https://github.com/panewslab/skills',
              body: {
                en: 'Created a public toolkit for news discovery, reading, and author submissions.',
                zh: '开发公开工具，支持新闻检索、阅读和作者发稿。',
              },
            },
          ],
        },
        {
          title: { en: 'PANONY AI products', zh: 'PANONY AI 产品' },
          highlights: [
            {
              label: 'CIP',
              url: 'https://cip.panewslab.com/',
              body: {
                en: 'Built the workflow platform from its first commit, including a script compiler, visual editor, resumable execution, human approval, and run tracking. Integrated PANews article submissions.',
                zh: '从首个提交开始开发工作流平台，交付脚本编译器和可视化编辑器，支持工作流等待人工审批、恢复执行和追踪运行结果，并接入 PANews 发稿流程。',
              },
            },
            {
              label: 'OTRouter',
              url: 'https://router.omnitools.ai/developers',
              body: {
                en: 'Helped redesign PAI Router and built the model gateway and console. Migrated users without breaking sessions and delivered OpenAI and Anthropic compatibility, streaming, provider failover, and billing based on delivered responses.',
                zh: '参与 PAI Router 的产品和架构重建，开发模型网关及控制台。迁移存量用户并保留会话，兼容 OpenAI 与 Anthropic 接口，支持流式响应、供应商故障切换和按实际交付结算。',
              },
            },
          ],
        },
      ],
    },
    {
      organization: { en: 'Odroe Inc.', zh: 'Odroe Inc.' },
      role: { en: 'Founder & Open-Source Developer · Alongside full-time roles', zh: '创始人、开源开发者 · 与全职工作并行' },
      period: { en: '2019 – Present', zh: '2019 – 至今' },
      url: 'https://github.com/odroe',
      groups: [
        {
          highlights: [
            {
              body: {
                en: 'Founded Odroe, delivered client software, and designed, published, and maintained developer tools for Dart and Flutter.',
                zh: '创办 Odroe，承接客户软件开发，同时设计、发布并维护面向 Dart 和 Flutter 的开发工具。',
              },
            },
            {
              label: 'Prisma Dart / Dart ORM',
              url: 'https://github.com/medz/dart-orm',
              body: {
                en: 'Created generated, type-safe database queries for Dart and Flutter. Released the Dart ORM 6.0 preview with direct SQLite and PostgreSQL access, transactions, and migrations.',
                zh: '创建面向 Dart 和 Flutter 的生成式、类型安全查询接口。后续发布 Dart ORM 6.0 预览，支持直接访问 SQLite 和 PostgreSQL，提供事务和数据库迁移。',
              },
              reference: {
                label: {
                  en: 'Official Flutter demo of Prisma Dart with PostgreSQL',
                  zh: 'Flutter 官方演示（Prisma Dart 接入 PostgreSQL）',
                },
                url: 'https://www.youtube.com/watch?v=5Avx81nel_s',
              },
            },
            {
              label: 'Spry',
              url: 'https://pub.dev/packages/spry',
              body: {
                en: 'Built a Dart server framework that targets the Dart VM, Node.js, Bun, Deno, and Cloudflare Workers from the same routes and generates OpenAPI documentation.',
                zh: '开发 Dart 服务端框架，让同一套路由可以构建到 Dart VM、Node.js、Bun、Deno 和 Cloudflare Workers，并从路由生成 OpenAPI 文档。',
              },
            },
            {
              label: 'Open Authenticator',
              url: 'https://apps.apple.com/us/app/open-authenticator/id1583588049',
              body: {
                en: 'Built a Flutter two-factor authentication app and launched it on the App Store in 2021. Later implemented migration of existing account data to SQLite.',
                zh: '开发 Flutter 双因素认证工具，于 2021 年在 App Store 上架，后续实现历史账户数据向 SQLite 的迁移。',
              },
            },
          ],
        },
      ],
    },
    {
      organization: {
        en: 'Chengdu Zhiyi Chuangxiang Technology Co., Ltd.',
        zh: '成都智艺创想科技有限公司',
      },
      role: { en: 'Engineering Director', zh: '技术总监' },
      period: { en: '2015 – 2019', zh: '2015 – 2019' },
      groups: [
        {
          highlights: [
            {
              label: 'ThinkSNS+',
              url: 'https://github.com/slimkit/plus',
              body: {
                en: 'Progressed from ThinkSNS V4 lead developer to Engineering Director. Set the stack and architecture for a four-person backend team and led the ThinkPHP-to-Laravel rewrite. Built REST APIs and a Composer plugin system for standalone admin and mobile clients and maintained the 2.x releases.',
                zh: '从 ThinkSNS V4 主程做到技术总监，负责四人后端团队的技术选型、架构和核心开发。将旧 ThinkPHP 系统重写为基于 Laravel 的 ThinkSNS+，建设 REST API 和 Composer 插件机制，支持独立管理端和移动端，持续维护并发布 2.x 版本。',
              },
            },
            {
              body: {
                en: 'Led backend architecture, cluster design, and integration for Zhejiang Satellite TV’s China Blue BULO app, writing most of the backend and delivery documentation. Helped deliver community platforms for Huawei Xinsheng, Huawei Weibo, and Midea Group.',
                zh: '主导浙江卫视「中国蓝 BULO」App 的后端架构、集群设计与系统整合，完成主要后端开发和交付文档。与团队交付华为心声、华为微博和美的集团社区平台。',
              },
            },
          ],
        },
      ],
    },
    {
      organization: {
        en: 'phpwind / Independent Development',
        zh: 'phpwind 团队 / 独立开发与创业',
      },
      role: { en: 'Plugin and Template Developer', zh: '插件与模板开发' },
      period: { en: 'Before 2015', zh: '2015 年之前' },
      groups: [
        {
          highlights: [
            {
              body: {
                en: 'Built community plugins and templates before joining the phpwind team. Published open-source plugins and delivered custom plugin and forum development for entrepreneurs and small businesses.',
                zh: '从 phpwind 社区的插件与模板开发起步，后来加入团队。期间发布开源插件，也为创业者和小型企业提供插件定制与论坛二次开发。',
              },
            },
            {
              body: {
                en: 'Continued developing phpwind after the team became part of Alibaba. Resigned from Alibaba before joining Zhiyi Chuangxiang.',
                zh: '团队并入阿里巴巴后继续参与 phpwind 开发。从阿里巴巴辞职后加入智艺创想。',
              },
            },
          ],
        },
      ],
    },
  ],
  projects: [
    {
      name: 'dartc',
      url: 'https://github.com/medz/dartc',
      description: {
        en: 'Native compiler written in Dart that produces standalone executables and C ABI-compatible libraries.',
        zh: '用 Dart 开发的原生编译器，可生成独立可执行文件及 C ABI 兼容原生库。',
      },
    },
    {
      name: 'napi',
      url: 'https://github.com/medz/napi',
      description: {
        en: 'Builds native Node.js addons from Dart code and generates TypeScript declarations.',
        zh: '将 Dart 代码构建为 Node.js 原生扩展，同时生成 TypeScript 类型声明。',
      },
    },
    {
      name: 'Alien Signals Dart',
      url: 'https://github.com/medz/alien-signals-dart',
      description: {
        en: 'Fine-grained Dart reactivity library used by the Solidart state-management framework.',
        zh: 'Dart 细粒度响应式库，被 Solidart 用作响应式依赖。',
      },
    },
  ],
  skills: [
    { label: { en: 'Languages', zh: '语言' }, value: 'TypeScript · JavaScript · Dart · Go · PHP' },
    { label: { en: 'Web & mobile', zh: 'Web 与移动端' }, value: 'Vue / Nuxt · React · Flutter · SwiftUI' },
    { label: { en: 'Backend & Ops', zh: '后端与部署' }, value: 'Node.js · Bun · Nitro · Laravel · Cloudflare Workers · Docker · GitHub Actions' },
    { label: { en: 'Data & search', zh: '数据与搜索' }, value: 'PostgreSQL · MySQL · SQLite · Elasticsearch' },
    { label: { en: 'AI engineering', zh: 'AI 工程' }, value: 'LLM gateways · OpenAI / Anthropic APIs · Streaming · Agent workflows' },
  ],
};
