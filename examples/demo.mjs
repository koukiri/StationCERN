/**
 * 最小可运行示例：把一组字段变成 LICENSE 与 README.md。
 *
 * 运行：node examples/demo.mjs
 * 产物：examples/output/LICENSE、examples/output/README.md
 *
 * 该脚本不依赖网络或数据库——生成纯属本地计算。
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  buildLicense,
  buildReadme,
  utf8Bytes,
  LICENSE_LABEL,
  LICENSE_SHORT,
} from '../src/index.ts';

const outDir = join(dirname(fileURLToPath(import.meta.url)), 'output');
mkdirSync(outDir, { recursive: true });

// ------------------------------------------------------------
// 1. 三份许可证全文的体量（正文取自 SPDX 官方文本）
// ------------------------------------------------------------
console.log('许可证变体：');
for (const variant of /** @type {const} */ (['S', 'W', 'P'])) {
  const text = buildLicense(variant);
  console.log(
    `  ${LICENSE_SHORT[variant]}  ${LICENSE_LABEL[variant]}  ` +
      `${utf8Bytes(text).toLocaleString('zh-CN')} B`,
  );
}
console.log('');

// ------------------------------------------------------------
// 2. 组装一份 README（字段即调用方输入）
// ------------------------------------------------------------
const readme = buildReadme({
  title: '示例项目',
  description: '一段项目简介。',
  variant: 'S',
  copyright: 'Copyright (c) 2026 张三',
  sourceLocation: 'https://example.com/demo-project',
  sequence: 1,
  exportedAt: new Date('2026-12-04T00:00:00Z'),
});

const license = buildLicense('S');

writeFileSync(join(outDir, 'LICENSE'), license, 'utf8');
writeFileSync(join(outDir, 'README.md'), readme, 'utf8');

console.log(`README.md（${utf8Bytes(readme)} B）：`);
console.log(readme);
console.log('产物已写入 examples/output/');
