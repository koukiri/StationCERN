/**
 * 公开入口。
 *
 * 只导出生成所需的全部符号，隐藏内部实现细节。
 */
export {
  buildLicense,
  buildReadme,
  utf8Bytes,
  TEXT_FILE_MAX,
  LICENSE_LABEL,
  LICENSE_SHORT,
  type LicenseVariant,
  type ReadmeInput,
} from './artifacts.ts';

export { CERN_OHL_TEXTS } from './licenses.ts';
