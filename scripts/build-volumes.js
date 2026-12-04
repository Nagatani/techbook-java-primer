#!/usr/bin/env node
/**
 * 上巻・下巻を順にビルドする（巻の定義は scripts/book-volumes.js）。
 *
 * 巻ごとに環境変数 BOOK_VOLUME を付けて `npx vivliostyle build` を呼ぶ。版（BOOK_EDITION）と
 * 出力先（BOOK_TARGET）は呼び出した側の環境変数をそのまま引き継ぐ。出力するファイル名は
 * vivliostyle.config.js が巻ごとに決める（output/techbook-java-primer-vol1.pdf など）。
 *
 * 使い方:
 *   node scripts/build-volumes.js                     上巻と下巻
 *   node scripts/build-volumes.js --volume 2          下巻だけ（npm run build -- --volume 2）
 *   node scripts/build-volumes.js -- --crop-marks     残りの引数はVivliostyleに渡す。
 *                                                     引数の中の {vol} は巻の番号に置き換える
 *                                                     （-o output/press-vol{vol}.pdf）
 *
 * BOOK_CHAPTERS で章を選んだときは、選んだ章を1つも含まない巻は作らない（BOOK_CHAPTERS=1-5 なら上巻だけ）。
 *
 * BOOK_TARGET=epub のときは、巻ごとにビルドの前に scripts/epub-assets.js を動かす
 * （表紙の画像が巻ごとに違い、EPUBの作業用ディレクトリを空にする必要があるため）。
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { VOLUMES, chaptersOf } = require('./book-volumes.js');

const ROOT = path.join(__dirname, '..');

function parseArgs(argv) {
  const volumes = [];
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--volume') volumes.push(argv[++i]);
    else if (a.startsWith('--volume=')) volumes.push(a.slice('--volume='.length));
    else if (a === '--') rest.push(...argv.slice(i + 1)), (i = argv.length);
    else rest.push(a);
  }
  for (const v of volumes) {
    if (!VOLUMES[v]) throw new Error(`--volume には ${Object.keys(VOLUMES).join('・')} を指定してください（指定: ${v}）`);
  }
  return { volumes: volumes.length ? volumes : Object.keys(VOLUMES), rest };
}

function run(command, args, env) {
  const result = spawnSync(command, args, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...env } });
  if (result.status !== 0) process.exit(result.status || 1);
}

const { volumes, rest } = parseArgs(process.argv.slice(2));
for (const volume of volumes) {
  const { name, title } = VOLUMES[volume];
  if (!chaptersOf(volume).length) {
    console.log(`\n== ${name}（${title}）には BOOK_CHAPTERS で選んだ章がないので作りません ==`);
    continue;
  }
  console.log(`\n== ${name}（${title}）をビルドします ==`);
  const env = { BOOK_VOLUME: volume };
  if (process.env.BOOK_TARGET === 'epub') run('node', ['scripts/epub-assets.js'], env);
  run('npx', ['vivliostyle', 'build', ...rest.map((a) => a.replaceAll('{vol}', volume))], env);
}
