# @nel/cern-ohl-artifacts

从一组字段生成 **CERN-OHL LICENSE** 与 **README.md** 的零依赖生成器。

> 维护者：Nijigen Engineering Lab（二次方工程部）

给定项目名称、许可证变体、版权声明与来源地址，生成可直接分发的
`LICENSE`（所选许可证全文）与 `README.md`（固定模板）。
生成器是纯函数：不访问网络、不读写文件、不依赖任何后端。

```
输入字段 ──► buildLicense(variant) ──► LICENSE（所选许可证全文，原样）
        └─► buildReadme(input)   ──► README.md（固定模板）
```

## 为什么需要它

开源硬件分发时，`LICENSE` 与 `README.md` 是合规分发的最小组成：
作者必须把所选许可证的**全文**与版权声明一同交给下游。手工完成这件事
既容易漏改年份、也容易贴错变体。本生成器把这两件事固定下来：

- `LICENSE`：所选变体的许可证**全文**，原样写入，不做任何改写；
- `README.md`：固定模板，把许可、来源、版本、导出时间、版权声明落成文本；
- 两个文件都是纯本地计算，不访问网络、不读写文件、不依赖任何后端。

## 安装

```bash
npm install @nel/cern-ohl-artifacts
# 或直接从源码复制 src/ 目录，本项目没有任何运行时依赖
```

包以 TS 源码直接导出（`exports` 指向 `src/index.ts`），
由 Vite / tsc 直接编译，无需预构建。

## 使用

### Node / 现代打包器

```ts
import { buildLicense, buildReadme, utf8Bytes, TEXT_FILE_MAX } from '@nel/cern-ohl-artifacts';

const license = buildLicense('S'); // CERN-OHL-S-2.0 全文
const readme = buildReadme({
  title: '示例项目',
  description: '一段项目简介。',
  variant: 'S',
  copyright: 'Copyright (c) 2026 张三',
  sourceLocation: 'https://example.com/demo-project',
  sequence: 1,
});

if (utf8Bytes(license) > TEXT_FILE_MAX || utf8Bytes(readme) > TEXT_FILE_MAX) {
  throw new Error('生成的文本文件超过 256 KiB');
}
```

### 浏览器

```ts
import { buildLicense, buildReadme } from '@nel/cern-ohl-artifacts';

const blob = new Blob([buildLicense('P')], { type: 'text/plain' });
const a = Object.assign(document.createElement('a'), {
  href: URL.createObjectURL(blob),
  download: 'LICENSE',
});
a.click();
```

### 直接跑示例

```bash
node examples/demo.mjs   # 产物写入 examples/output/
```

## API

| 符号                    | 说明                                              |
| ----------------------- | ------------------------------------------------- |
| `LicenseVariant`        | `'S' \| 'W' \| 'P'`，对应 CERN-OHL 三个变体       |
| `LICENSE_LABEL`         | 带中文描述的展示名，如 `CERN-OHL-S-2.0（强互惠）` |
| `LICENSE_SHORT`         | 仅 SPDX 标识，如 `CERN-OHL-S-2.0`                 |
| `buildLicense(variant)` | 返回许可证全文（统一为 `\n` 换行）                |
| `buildReadme(input)`    | 返回 README.md 文本，`input` 见下                 |
| `utf8Bytes(text)`       | UTF-8 字节数                                      |
| `TEXT_FILE_MAX`         | 单文件建议上限：`256 * 1024` 字节                 |
| `CERN_OHL_TEXTS`        | 三份许可证全文的原始字符串常量                    |

`buildReadme` 的入参：

| 字段             | 类型             | 说明                                     |
| ---------------- | ---------------- | ---------------------------------------- |
| `title`          | `string`         | 项目名称，必填                           |
| `description`    | `string`         | 项目简介，可为空                         |
| `variant`        | `LicenseVariant` | 许可证变体                               |
| `copyright`      | `string`         | 版权声明行，如 `Copyright (c) 2026 张三` |
| `sourceLocation` | `string`         | 来源地址，可为空                         |
| `sequence`       | `number`         | 版本序号，从 1 开始                      |
| `exportedAt`     | `Date?`          | 导出时间，默认当前时刻                   |

## README 模板

```markdown
# {项目名称}

{项目简介}

- 许可：{CERN-OHL-S/W/P}-2.0
- 来源：{Source Location，用户填或留空}
- 版本：v{n}
- 导出时间：{ISO 时间}

## 版权声明

{版权声明行}

## 许可证

本作品按 CERN Open Hardware Licence Version 2 发布。
完整许可证正文见同目录 LICENSE 文件。
```

规则：

- `description` 为空时整段省略；
- `sourceLocation` 为空时**整行省略**，不留 `- 来源：` 空壳；
  CERN-OHL 只强制保留 Notices（版权声明与许可证标识），来源地址是推荐项；
- `exportedAt` 使用 ISO 8601（`toISOString()`），保证可排序、可审计。

## 许可证全文

三份正文取自 [SPDX 许可证数据库](https://github.com/spdx/license-list-data)的官方纯文本，
内联在 `src/licenses.ts`，同时也以源文件形式放在 `licenses/`：

| 变体           | 强/弱互惠 | 行数 | UTF-8 字节 |
| -------------- | --------- | ---- | ---------- |
| CERN-OHL-S-2.0 | 强互惠    | 289  | 13,419     |
| CERN-OHL-W-2.0 | 弱互惠    | 310  | 14,529     |
| CERN-OHL-P-2.0 | 许可式    | 199  | 8,855      |

替换或修改 `licenses/*.txt` 后运行 `node scripts/embed-licenses.mjs`，
可重新生成 `src/licenses.ts`。

## 目录结构

```
.
├── src/
│   ├── artifacts.ts        # 生成器核心：buildLicense / buildReadme / utf8Bytes
│   ├── licenses.ts         # 三份许可证全文（由脚本内联生成）
│   └── index.ts            # 公开入口
├── licenses/               # 许可证全文源文件（SPDX 官方文本）
├── scripts/
│   └── embed-licenses.mjs  # txt → src/licenses.ts
├── examples/
│   ├── demo.mjs            # 最小可运行示例
│   └── output/             # demo 产物（LICENSE / README.md）
├── LICENSE
└── README.md
```

## 设计决策

- **原样写入**：字节精确复制官方全文，只统一 `\r\n` → `\n`，不改措辞、不加页眉；
- **零依赖**：不引入 zip、markdown、日期库，运行时无任何第三方包；
- **不代替作者做法律判断**：生成器只提供选项与全文，是否选对变体由作者负责；
- **纯函数**：给定相同输入产出相同文本，便于测试与审计。

## 许可

本生成器代码以 **MIT** 许可发布，见 [LICENSE](./LICENSE)。

`src/licenses.ts` 与 `licenses/` 中的三份许可证正文版权归 CERN 所有，
按各自许可证条款使用；此处收录仅为让生成器离线可用。

> 本项目不是法律意见。许可证选择与合规义务由使用者自行承担。