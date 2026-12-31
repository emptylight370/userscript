import { defineConfig, type Plugin } from 'vite';
import monkey from 'vite-plugin-monkey';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// 全局元数据的权威来源是 package.json：author/homepage/homepageURL/supportURL/license
// 由插件自动读取 package.json 对应字段补齐；namespace 与 @source 从 repository 派生。
const pkg = createRequire(import.meta.url)('./package.json') as {
  repository?: string | { url?: string };
};
const repoUrl =
  typeof pkg.repository === 'string'
    ? pkg.repository
    : (pkg.repository?.url ?? '');
// git URL（git+https://...git）转网页地址，裸 https 地址原样保留
const repoHome = repoUrl.replace(/^git\+/, '').replace(/\.git$/, '');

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
  /** 匹配规则，match 与 include 同组；页面脚本至少配一个，后台/定时脚本可省略 */
  match?: string[];
  include?: string[];
  /** ScriptCat 后台脚本：输出无值的 @background 行，此时 match/include 可省略 */
  background?: boolean;
  /** ScriptCat 定时脚本：crontab 表达式，输出 @crontab "<表达式>"（本身即特殊后台脚本，无需再声明 background） */
  crontab?: string;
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

  // match 与 include 二选一，至少配置一个；ScriptCat 后台/定时脚本无需匹配页面，可省略
  const hasMatch = meta.match && meta.match.length > 0;
  const hasInclude = meta.include && meta.include.length > 0;
  const isStandalone = Boolean(meta.background) || Boolean(meta.crontab);
  if (!hasMatch && !hasInclude && !isStandalone) {
    throw new Error(
      `[userscript] "${mode}" 的 meta.json 需要至少配置 match 或 include 之一（后台/定时脚本可改用 background 或 crontab）`,
    );
  }

  // 拼接脚本源码地址：仓库地址 + GitHub blob 路径，指向该脚本的 main.ts（默认分支 main）
  const source = `${repoHome}/blob/main/src/${mode}/main.ts`;

  // 多语言 name 对象必须提供默认名（'' 键），缺失时插件会回退到 package.json.name
  if (typeof meta.name !== 'string' && !meta.name['']) {
    throw new Error(
      `[userscript] "${mode}" 的 meta.json 多语言 name 对象需要包含 '' 键（默认名称）`,
    );
  }

  // ScriptCat 的后台/定时脚本代码被包进 async 函数体执行，生命周期靠返回的 Promise 跟踪；
  // monkey 产物是 IIFE 语句（Promise 被吞掉），此处把它改写为 `return IIFE;` 让 Promise 透出。
  // 仅对声明了 background/crontab 的脚本生效——页面脚本以 script 标签注入，顶层 return 会语法错误。
  const scriptCatReturn = (): Plugin => ({
    name: 'userscript-scriptcat-return',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        // monkey 把主脚本以 chunk 形式写回 bundle（meta/local 才是 asset）。
        // ScriptCat 要求 exec() 返回 Promise 才跟踪生命周期（否则仅打
        // "backscript return not promise" 日志），因此把 IIFE 改写为
        // `return (async function(){...})();`：同步 throw 会转为 Promise
        // 拒绝，CATRetryError 的 instanceof 判定与重试入队才能生效。
        const injectReturn = (source: string): string => {
          const syncIdx = source.indexOf('\n(function');
          const asyncIdx = source.indexOf('\n(async function');
          if (asyncIdx >= 0 && (syncIdx < 0 || asyncIdx < syncIdx)) {
            // 插件已生成 async 包装（源码含顶层 await），只需 return 透出
            const start = asyncIdx + 1;
            return source.slice(0, start) + 'return ' + source.slice(start);
          }
          if (syncIdx < 0) return source;
          // 同步包装：转 async，让异常以 Promise 拒绝的形式交给 ScriptCat
          const start = syncIdx + 1;
          return (
            source.slice(0, start) + 'return (async ' + source.slice(start + 1)
          );
        };
        for (const file of Object.values(bundle)) {
          if (!file.fileName.endsWith('.user.js')) continue;
          if (file.type === 'chunk') {
            file.code = injectReturn(file.code);
          } else if (file.type === 'asset') {
            file.source = injectReturn(String(file.source));
          }
        }
      },
    },
  });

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
          namespace: repoHome,
          source,
          // ScriptCat 专有键：background 为无值标记行 @background，crontab 输出 @crontab "<表达式>"
          $extra: {
            ...(meta.background ? { background: '' } : {}),
            ...(meta.crontab ? { crontab: meta.crontab } : {}),
            ...meta.custom,
          },
        },
        metaFile: true,
        transformMetadata({ target, entries }) {
          if (target === 'meta')
            return entries.filter(([key]) => key !== 'resource');
          return entries;
        },
      }),
      ...(isStandalone ? [scriptCatReturn()] : []),
    ],
  };
});
