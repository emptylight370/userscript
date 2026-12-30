import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

/** 所有脚本共用的全局元数据 */
const globalMeta = {
  namespace: 'https://github.com/emptylight370/userscript',
  homepage: 'https://github.com/emptylight370/userscript',
  homepageURL: 'https://github.com/emptylight370/userscript',
  author: 'EmptyLight',
  supportURL: 'https://github.com/emptylight370/userscript/issues/new',
};

/** 多语言文本：'' 为默认值，其余键为 locale 标签（如 zh-CN），输出为 @key:locale */
type LocaleText = Record<string, string>;

/** src/<目录名>/meta.json 的结构 */
interface ScriptMeta {
  /** 元数据 @name（支持多语言对象）；产物文件名固定使用脚本目录名 */
  name: string | LocaleText;
  version: string;
  description?: string | LocaleText;
  /** 可选，脚本图标 @icon；不配置则不输出该行 */
  icon?: string;
  /** 匹配规则，match 与 include 同组、至少配一个（二者都可选） */
  match?: string[];
  include?: string[];
  /** 附加元数据键值对，经 $extra 写入脚本头（@source 由 homepage 自动拼接，无需在此配置） */
  custom?: Record<string, string | string[]>;
}

const srcDir = resolve(fileURLToPath(new URL('./src', import.meta.url)));

// 构建时扫描 src/*/meta.json，读取每个脚本独立维护、可随时变化的数据
const scripts: Record<string, ScriptMeta> = {};
for (const name of readdirSync(srcDir)) {
  const file = resolve(srcDir, name, 'meta.json');
  if (existsSync(file)) {
    scripts[name] = JSON.parse(readFileSync(file, 'utf-8')) as ScriptMeta;
  }
}

// 每个脚本通过 vite --mode <目录名> 选择
export default defineConfig(({ mode }) => {
  const meta = scripts[mode];
  if (!meta) {
    const names = Object.keys(scripts).join(', ');
    throw new Error(
      `[userscript] 未知脚本 "${mode}"，可用脚本：${names}（通过 --mode <脚本名> 指定）`,
    );
  }

  // match 与 include 二选一，至少配置一个
  const hasMatch = meta.match && meta.match.length > 0;
  const hasInclude = meta.include && meta.include.length > 0;
  if (!hasMatch && !hasInclude) {
    throw new Error(
      `[userscript] "${mode}" 的 meta.json 需要至少配置 match 或 include 之一`,
    );
  }

  // 拼接脚本源码地址：homepage + GitHub blob 路径，指向该脚本的 main.ts（默认分支 main）
  const source = `${globalMeta.homepage}/blob/main/src/${mode}/main.ts`;

  // 多语言 name 对象必须提供默认名（'' 键），缺失时插件会回退到 package.json.name
  if (typeof meta.name !== 'string' && !meta.name['']) {
    throw new Error(
      `[userscript] "${mode}" 的 meta.json 多语言 name 对象需要包含 '' 键（默认名称）`,
    );
  }

  return {
    build: {
      outDir: 'dist',
      // 多脚本共享 dist 目录，逐个构建时不能清空
      emptyOutDir: false,
    },
    plugins: [
      monkey({
        entry: `src/${mode}/main.ts`,
        // 产物名使用脚本目录名，与 meta.json 中的显示名解耦
        scriptFile: `${mode}.user.js`,
        userscript: {
          name: meta.name,
          version: meta.version,
          description: meta.description,
          ...(meta.icon ? { icon: meta.icon } : {}),
          ...(hasMatch ? { match: meta.match } : {}),
          ...(hasInclude ? { include: meta.include } : {}),
          ...globalMeta,
          source,
          $extra: meta.custom,
        },
        metaFile: true,
        transformMetadata({ target, entries }) {
          if (target === 'meta')
            return entries.filter(([key]) => key !== 'resource');
          return entries;
        },
      }),
    ],
  };
});
