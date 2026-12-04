/**
 * LICENSE 与 README.md 的生成器。
 *
 * 只做一件事：把调用方给出的字段变成两个文件的内容。
 * 不访问网络、不读写文件、不依赖任何后端。
 *
 * 两条约定：
 *   LICENSE = 所选变体的许可证全文，原样写入，不做任何改写
 *   README  = 固定模板，字段来自调用方输入
 *
 * 生成器不代写也不改写协议内容——CERN-OHL 的义务由作者承担，
 * 生成器只负责把使用者的选择如实落成文件。
 */
import { CERN_OHL_TEXTS } from './licenses.ts';

export type LicenseVariant = 'S' | 'W' | 'P';

export const LICENSE_LABEL: Record<LicenseVariant, string> = {
  S: 'CERN-OHL-S-2.0（强互惠）',
  W: 'CERN-OHL-W-2.0（弱互惠）',
  P: 'CERN-OHL-P-2.0（许可式）',
};

export const LICENSE_SHORT: Record<LicenseVariant, string> = {
  S: 'CERN-OHL-S-2.0',
  W: 'CERN-OHL-W-2.0',
  P: 'CERN-OHL-P-2.0',
};

const LICENSE_FULL: Record<LicenseVariant, string> = {
  S: CERN_OHL_TEXTS.S,
  W: CERN_OHL_TEXTS.W,
  P: CERN_OHL_TEXTS.P,
};

/** 许可证全文（原样，仅统一换行）。 */
export function buildLicense(variant: LicenseVariant): string {
  return LICENSE_FULL[variant].replace(/\r\n/g, '\n');
}

export interface ReadmeInput {
  /** 项目名称 */
  title: string;
  /** 项目简介，可为空 */
  description: string;
  variant: LicenseVariant;
  /** 用户填写的版权声明行，如 `Copyright (c) 2026 张三` */
  copyright: string;
  /** 来源地址，可为空 */
  sourceLocation: string;
  /** 版本序号，从 1 开始 */
  sequence: number;
  /** 导出时间，默认当前时刻 */
  exportedAt?: Date;
}

/**
 * README.md 内容。
 *
 * 与文档模板的唯一差别：来源为空时**整行省略**，不留 `- 来源：` 这样的空壳。
 * CERN-OHL 只要求保留 Notices（版权声明与许可证标识），来源地址是推荐项。
 */
export function buildReadme(input: ReadmeInput): string {
  const at = (input.exportedAt ?? new Date()).toISOString();
  const lines: string[] = [];

  lines.push(`# ${input.title.trim()}`);
  lines.push('');

  const desc = input.description.trim();
  if (desc) {
    lines.push(desc);
    lines.push('');
  }

  lines.push(`- 许可：${LICENSE_SHORT[input.variant]}`);
  const src = input.sourceLocation.trim();
  if (src) lines.push(`- 来源：${src}`);
  lines.push(`- 版本：v${input.sequence}`);
  lines.push(`- 导出时间：${at}`);
  lines.push('');
  lines.push('## 版权声明');
  lines.push('');
  lines.push(input.copyright.trim());
  lines.push('');
  lines.push('## 许可证');
  lines.push('');
  lines.push('本作品按 CERN Open Hardware Licence Version 2 发布。');
  lines.push('完整许可证正文见同目录 LICENSE 文件。');
  lines.push('');

  return lines.join('\n');
}

/** UTF-8 字节数。 */
export function utf8Bytes(text: string): number {
  return new TextEncoder().encode(text).length;
}

/** 单文件建议上限：256 KiB。 */
export const TEXT_FILE_MAX = 256 * 1024;
