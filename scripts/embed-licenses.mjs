/**
 * 从 licenses/*.txt 重新生成 src/licenses.ts。
 *
 * 正文来自 SPDX 许可证数据库（spdx/license-list-data）的官方纯文本。
 * 修改或替换 txt 后运行本脚本，即可把全文重新内联为字符串常量，
 * 保证生成器本身零 I/O、零依赖。
 *
 * 运行：node scripts/embed-licenses.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const licenseDir = join(root, 'licenses');
const files = {
  S: 'CERN-OHL-S-2.0.txt',
  W: 'CERN-OHL-W-2.0.txt',
  P: 'CERN-OHL-P-2.0.txt',
};

let out = `/**
 * 三份许可证全文。
 *
 * 正文取自 SPDX 许可证数据库（spdx/license-list-data）的官方纯文本，
 * 内联为字符串常量，使生成器零 I/O、零依赖，浏览器与 Node 均可直接使用。
 * 运行 node scripts/embed-licenses.mjs 可从 licenses/*.txt 重新生成本文件。
 */

export const CERN_OHL_TEXTS = {
`;

for (const [key, file] of Object.entries(files)) {
  const text = readFileSync(join(licenseDir, file), 'utf8').replace(/\r\n/g, '\n');
  out += `  ${key}: ${JSON.stringify(text)},\n`;
}

out += `} as const;\n`;

const target = join(root, 'src', 'licenses.ts');
writeFileSync(target, out);
console.log(`written ${target} (${out.length} chars)`);
