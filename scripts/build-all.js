#!/usr/bin/env node
/**
 * 配布する出力をまとめて作る（npm run build:all）。
 *
 * 図の変換（mermaid:convert）を1回だけ行い、次の出力を上巻・下巻の順に作る。
 *   ALPHA版のPDF   output/techbook-java-primer-vol{1,2}.pdf          （npm run build と同じ）
 *   正規版のPDF    output/techbook-java-primer-release-vol{1,2}.pdf  （npm run build:release）
 *   KDPの本文PDF   output/techbook-java-primer-kdp-vol{1,2}.pdf      （npm run build:kdp）
 *   EPUB           output/techbook-java-primer-vol{1,2}.epub         （npm run build:epub）
 * 入稿用PDF（build:press）はDockerが要るので含めない。
 *
 * 1つの出力が失敗しても残りを作り、最後に結果の一覧を出す（失敗があれば終了コード1）。
 * 残りの引数は scripts/build-volumes.js に渡す（npm run build:all -- --volume 2 で下巻だけ）。
 */
const { spawnSync } = require('child_process');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const TARGETS = [
  { name: 'ALPHA版のPDF', env: { BOOK_EDITION: 'alpha' } },
  { name: '正規版のPDF', env: { BOOK_EDITION: 'release' } },
  { name: 'KDPの本文PDF', env: { BOOK_EDITION: 'release', BOOK_TARGET: 'kdp' } },
  { name: 'EPUB', env: { BOOK_EDITION: process.env.BOOK_EDITION || 'release', BOOK_TARGET: 'epub' } },
];

function run(args, env = {}) {
  const base = { ...process.env };
  delete base.BOOK_TARGET;
  const result = spawnSync('node', args, { cwd: ROOT, stdio: 'inherit', env: { ...base, ...env } });
  return result.status === 0;
}

const started = Date.now();
if (!run(['scripts/convert-mermaid-to-images.js'])) {
  console.error('\n図の変換に失敗したため、ビルドを中止します');
  process.exit(1);
}

const results = [];
for (const target of TARGETS) {
  console.log(`\n==== ${target.name} ====`);
  const t = Date.now();
  const ok = run(['scripts/build-volumes.js', ...process.argv.slice(2)], target.env);
  results.push({ ...target, ok, seconds: Math.round((Date.now() - t) / 1000) });
}

console.log('\n==== 結果 ====');
for (const r of results) console.log(`${r.ok ? '成功' : '失敗'}  ${r.name}（${r.seconds}秒）`);
console.log(`合計 ${Math.round((Date.now() - started) / 1000)}秒`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
