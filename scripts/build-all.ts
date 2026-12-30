// 全量构建：自动发现 src/*/meta.json 的所有脚本，逐个并行调用 vite build
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { build } from 'vite';

const root: string = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir: string = resolve(root, 'src');

// 自动发现脚本：src/<目录>/meta.json，新增脚本零配置改动
const modes: string[] = readdirSync(srcDir).filter(
  (name) =>
    statSync(resolve(srcDir, name)).isDirectory() &&
    existsSync(resolve(srcDir, name, 'meta.json')),
);
if (modes.length === 0) {
  throw new Error(`[build-all] 未在 ${srcDir} 下发现任何 meta.json 脚本`);
}

// 全量构建即重建全部已知脚本，默认清空 dist 避免残留改名/已删除脚本的旧产物
if (process.argv.includes('--clean')) {
  rmSync(resolve(root, 'dist'), { recursive: true, force: true });
}

console.log(`[build-all] 构建 ${modes.length} 个脚本：${modes.join(', ')}`);
await Promise.all(modes.map((mode) => build({ root, mode })));
console.log('[build-all] 全部完成，产物见 dist/');
