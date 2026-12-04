#!/usr/bin/env node
/**
 * 書籍の構成（章・付録・演習・用語集）のあいだの食い違いを検査する。
 *
 * 章番号と章タイトルの正は manuscripts/chapterXX-*.md の1行目、
 * 付録の文字・題名・並び・関連する章の正は付録の登録表（scripts/appendices.js）とする。
 * ほかの場所（演習ディレクトリ、本文中の「第N章「…」」「付録X「…」」、付録の原稿とGitHubのREADMEの見出し、
 * 目次と付録一覧、用語集、相互参照ガイド）は、これに合っているかを検査するか、ここから生成する。
 * あわせて、本文・付録・演習・サンプルコードに絵文字がないことも検査する（CLAUDE.mdの表記ルール）。
 *
 *   node scripts/check-structure.js            検査する（問題があれば終了コード1）
 *   node scripts/check-structure.js crossref   相互参照ガイド（manuscripts/cross-reference-guide.md）を生成し直す
 */
const fs = require('fs');
const path = require('path');
const { APPENDICES, byLetter } = require('./appendices.js');

const ROOT = path.join(__dirname, '..');
const MS = path.join(ROOT, 'manuscripts');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const pad = (n) => String(n).padStart(2, '0');
const stripTags = (h) => h.replace(/<small>.*$/, '').replace(/<[^>]+>/g, '').replace(/^#+\s*/, '').trim();

/* ---------- 正となる情報 ---------- */

function chapters() {
  return fs.readdirSync(MS).filter((f) => /^chapter\d+-.*\.md$/.test(f)).sort().map((file) => {
    const n = Number(file.match(/^chapter(\d+)/)[1]);
    const title = stripTags(read(`manuscripts/${file}`).split('\n')[0]).replace(/^\d+章\s*/, '');
    return { n, file, title };
  });
}

/** 章番号の範囲表記（第3-7章、第3〜7章、第9・10章）を展開する */
function chapterNumbers(text) {
  const out = new Set();
  for (const m of text.matchAll(/第([\d・、\-〜～]+)章/g)) {
    for (const part of m[1].split(/[・、]/)) {
      const r = part.split(/[-〜～]/).map(Number);
      if (r.length === 2) for (let i = r[0]; i <= r[1]; i++) out.add(i);
      else if (r[0]) out.add(r[0]);
    }
  }
  return [...out];
}

/**
 * 原稿を段落（空行・見出し・コードブロックで区切ったまとまり）に分け、付録ごとに最初に案内した段落を調べる。
 * その段落に「付録X「題名」」とURL（appendix/<slug>/）の両方がなければ問題として返す
 */
function firstAppendixMentions(files) {
  const out = [];
  for (const file of files) {
    const blocks = [];
    let cur = null;
    let fence = false;
    let skip = false;
    read(`manuscripts/${file}`).split('\n').forEach((line, i) => {
      if (/^```/.test(line)) { fence = !fence; cur = null; return; }
      if (fence) return;
      if (/^#{1,2} /.test(line)) skip = /^## 本章の学習目標/.test(line);
      if (line.trim() === '' || /^#/.test(line)) { cur = null; return; }
      if (skip) return;
      if (!cur) { cur = { line: i + 1, text: '' }; blocks.push(cur); }
      cur.text += `${line}\n`;
    });
    for (const a of APPENDICES) {
      const mention = new RegExp(`付録${a.letter}(?![A-Za-z〜～])`);
      const b = blocks.find((bl) => mention.test(bl.text.replace(/付録[A-Z][〜～]付録?[A-Z]/g, '')));
      if (!b) continue;
      const titled = b.text.includes(`付録${a.letter}「${a.title}」`);
      const url = b.text.includes(`appendix/${a.slug}/`);
      if (!titled || !url) {
        const need = [!titled && `「付録${a.letter}「${a.title}」」と書く`, !url && `URL（\`…/appendix/${a.slug}/\`）を脚注などで添える`].filter(Boolean).join('、');
        out.push(`manuscripts/${file}:${b.line}: この章で初めて付録${a.letter}を案内する段落。${need}`);
      }
    }
  }
  return out;
}

/* ---------- 相互参照ガイドの生成 ---------- */

function crossrefGuide() {
  const chs = chapters();
  const L = [
    '# 章と付録の相互参照ガイド', '',
    '各章を読み終えたあとに、より深く学ぶための付録をまとめました。',
    'このページは`scripts/check-structure.js crossref`で、各章の見出しと付録の登録表（`scripts/appendices.js`）から生成しています。', '',
    '付録の本体は、GitHubリポジトリの`appendix/`の下に付録ごとのディレクトリで提供しています。',
    `各章の「よくあるエラーと対処法」の詳しい内容は、付録${APPENDICES.find((a) => a.slug === 'common-errors').letter}（\`appendix/common-errors/chapters/\`）にあります。`, '',
    '## 章ごとの関連付録', '',
  ];
  for (const c of chs) {
    const rel = APPENDICES.filter((a) => a.chapters.includes(c.n)).map((a) => `付録${a.letter}「${a.title}」`);
    L.push(`### 第${c.n}章 ${c.title}`, '');
    if (rel.length) L.push(...rel.map((r) => `- ${r}`));
    else L.push('- 関連する付録はありません');
    L.push('');
  }
  return L.join('\n').replace(/\n+$/, '') + '\n';
}

/* ---------- 検査 ---------- */

function walk(dir, pred, out = []) {
  if (!exists(dir)) return out;
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['node_modules', '.git', 'backup-mermaid'].includes(e.name)) walk(p, pred, out); }
    else if (pred(p)) out.push(p);
  }
  return out;
}

function check() {
  const problems = [];
  const chs = chapters();
  const byN = new Map(chs.map((c) => [c.n, c]));

  // 1. 演習ディレクトリ: exercises/chapterXX は章番号と一致し、READMEの見出しが章タイトルと一致する
  for (const c of chs) {
    const dir = `exercises/chapter${pad(c.n)}`;
    if (!exists(dir)) { problems.push(`${dir}: 第${c.n}章の演習ディレクトリがない`); continue; }
    const want = `# 第${c.n}章 ${c.title} - 演習課題`;
    const head = exists(`${dir}/README.md`) ? read(`${dir}/README.md`).split('\n')[0] : '';
    if (head !== want) problems.push(`${dir}/README.md: 見出しは「${want}」にする（現在: ${head || 'なし'}）`);
  }
  for (const d of fs.readdirSync(path.join(ROOT, 'exercises')).filter((d) => /^chapter\d+$/.test(d))) {
    if (!byN.has(Number(d.slice(7)))) problems.push(`exercises/${d}: 対応する章がない`);
  }
  for (const c of chs) {
    for (const [i, line] of read(`manuscripts/${c.file}`).split('\n').entries()) {
      for (const m of line.matchAll(/exercises\/chapter(\d+)/g)) {
        if (Number(m[1]) !== c.n) problems.push(`${c.file}:${i + 1}: 演習リンクが exercises/chapter${m[1]} を指している（chapter${pad(c.n)} にする）`);
      }
    }
  }

  // 2. 付録: 登録表（scripts/appendices.js）と、原稿の見出し・GitHubのディレクトリとREADMEの見出しが一致する
  for (const a of APPENDICES) {
    if (!exists(`manuscripts/${a.file}`)) { problems.push(`付録${a.letter}: manuscripts/${a.file} がない`); continue; }
    const h1 = read(`manuscripts/${a.file}`).split('\n')[0];
    const m = h1.match(/^# <b>付録([A-Z])<\/b> <span>(.+?)<\/span>/);
    if (!m) problems.push(`manuscripts/${a.file}:1: 見出しを「# <b>付録${a.letter}</b> <span>${a.title}</span>」の形にする`);
    else {
      if (m[1] !== a.letter) problems.push(`manuscripts/${a.file}:1: 付録${m[1]}になっている（登録表では付録${a.letter}。node scripts/appendix.js renumber で直す）`);
      if (m[2] !== a.title) problems.push(`manuscripts/${a.file}:1: 題名が「${m[2]}」（登録表では「${a.title}」）`);
    }
    if (!exists(`${a.dir}/README.md`)) problems.push(`付録${a.letter}: ${a.dir}/README.md がない`);
    else if (!read(`${a.dir}/README.md`).startsWith(`# 付録${a.letter} `)) problems.push(`${a.dir}/README.md: 見出しを「# 付録${a.letter} …」にする`);
    if (Boolean(a.deepDive) !== exists(`${a.dir}/claims.yml`)) problems.push(`${a.dir}: deepDive（登録表）と claims.yml の有無が合っていない`);
  }
  const NOT_APPENDIX = ['java-time-api'];
  for (const d of fs.readdirSync(path.join(ROOT, 'appendix'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
    if (!NOT_APPENDIX.includes(d) && !APPENDICES.some((a) => a.slug === d)) problems.push(`appendix/${d}: 付録の登録表（scripts/appendices.js）にない`);
  }
  for (const f of fs.readdirSync(MS).filter((f) => /^appendix-.*\.md$/.test(f) && f !== 'appendix-index.md')) {
    if (!APPENDICES.some((a) => a.file === f)) problems.push(`manuscripts/${f}: 付録の登録表（scripts/appendices.js）にない`);
  }
  // 本文と付録の相互参照: 登録表で関連する章にした章の本文は、その付録を「付録X」かURL（appendix/<slug>/）で案内する。
  // 逆に、本文が案内している付録の登録表には、その章を関連する章として入れる（相互参照ガイドはこの表から作る）。
  // 第1章（付録をひととおり紹介する）と、全章から案内する付録（登録表の allChapters。よくあるエラー）は対象から外す
  for (const c of chs) {
    const text = read(`manuscripts/${c.file}`);
    for (const a of APPENDICES) {
      const linked = new RegExp(`付録${a.letter}(?![A-Za-z])|appendix/${a.slug}/`).test(text);
      if (a.chapters.includes(c.n) && !linked) problems.push(`${c.file}: 付録${a.letter}「${a.title}」の関連する章なのに、本文に案内がない（関係する箇所に「付録${a.letter}」の注釈か案内を書くか、scripts/appendices.js の chapters から外す）`);
      if (a.allChapters) continue;
      if (linked && !a.chapters.includes(c.n) && c.n !== 1) problems.push(`${c.file}: 本文が付録${a.letter}「${a.title}」を案内しているのに、scripts/appendices.js の chapters にこの章がない`);
    }
  }

  // 章で初めて付録を案内する箇所: 「付録X「題名」」と書き、同じ段落（脚注を含む）にURL（appendix/<slug>/）を置く。
  // 紙面の読者が、題名で内容を知り、URLでその付録へ辿れるようにする（2026-12-04〜）。2回目からは「付録X」だけでよい。
  // 対象は各章と「はじめに」。学習目標の節（本文の案内の予告）と、範囲の書き方（付録A〜W）は数えない
  problems.push(...firstAppendixMentions([...chs.map((c) => c.file), 'preface.md']));

  // 目次と付録一覧の表が、登録表の並びと合っている
  const toc = read('manuscripts/table-of-contents.md');
  const tocList = [...toc.matchAll(/\[付録([A-Z])　(.+?)\]\((appendix-[a-z0-9-]+\.md)\)/g)].map((m) => `${m[1]} ${m[2]} ${m[3]}`);
  const want = APPENDICES.map((a) => `${a.letter} ${a.title} ${a.file}`);
  if (tocList.join('\n') !== want.join('\n')) problems.push(`manuscripts/table-of-contents.md: 付録の項目を登録表の並びにする（「- [付録A　${APPENDICES[0].title}](${APPENDICES[0].file})」の形）`);
  const VOL = { 1: '上巻', 2: '下巻', both: '両巻' };
  const index = read('manuscripts/appendix-index.md');
  const rows = [...index.matchAll(/^\| ([A-Z]) \| (.+?) \|.*\| (上巻|下巻|両巻) \|$/gm)].map((m) => `${m[1]} ${m[2]} ${m[3]}`);
  if (rows.join('\n') !== APPENDICES.map((a) => `${a.letter} ${a.title} ${VOL[a.volume]}`).join('\n')) {
    problems.push('manuscripts/appendix-index.md: 付録の構成の表（文字・題名・掲載の巻）を登録表の並びにする');
  }

  // 3. 参照: 「付録X「題名」」「第N章「タイトル」」が実在し、題名が一致する
  const files = [
    ...walk('manuscripts', (p) => p.endsWith('.md')),
    ...walk('appendix', (p) => p.endsWith('README.md') || p.endsWith('.md')),
    ...walk('exercises', (p) => p.endsWith('.md')),
  ];
  for (const f of files) {
    const lines = read(f).split('\n');
    lines.forEach((line, i) => {
      const where = `${f}:${i + 1}`;
      for (const m of line.matchAll(/付録([A-Z])(\.\d+)?(?![A-Za-z])(?:\s*「([^」]+)」)?/g)) {
        const a = byLetter.get(m[1]);
        if (m[2]) { problems.push(`${where}: 付録${m[1]}${m[2]} は旧い番号（付録Bの節番号）。付録の文字だけで書く`); continue; }
        if (!a) { problems.push(`${where}: 付録${m[1]} は存在しない（付録A〜${APPENDICES[APPENDICES.length - 1].letter}）`); continue; }
        if (m[3] && !a.title.includes(m[3]) && !m[3].includes(a.title)) problems.push(`${where}: 付録${m[1]}の題名は「${a.title}」（「${m[3]}」と書いている）`);
      }
      for (const m of line.matchAll(/第(\d+)章「([^」]+)」/g)) {
        const c = byN.get(Number(m[1]));
        if (!c) { problems.push(`${where}: 第${m[1]}章は存在しない`); continue; }
        if (!c.title.startsWith(m[2]) && !m[2].startsWith(c.title)) problems.push(`${where}: 第${m[1]}章の題名は「${c.title}」（「${m[2]}」と書いている）`);
      }
    });
  }

  // 4. 用語集: 本文の項目が指す章に、その用語が出てくる
  const texts = new Map(chs.map((c) => [c.n, read(`manuscripts/${c.file}`)]));
  const gl = read('manuscripts/glossary.md');
  const main = gl.slice(0, gl.indexOf('## 付録関連'));
  for (const line of main.split('\n')) {
    const m = line.match(/^- \*\*(.+?)\*\* - (.+)$/);
    if (!m) continue;
    const keys = glossaryKeys(m[1]);
    for (const n of chapterNumbers(m[2])) {
      const t = texts.get(n);
      if (!t) problems.push(`glossary.md: 「${m[1]}」の第${n}章は存在しない`);
      else if (!keys.some((k) => found(k, t))) problems.push(`glossary.md: 「${m[1]}」が第${n}章「${byN.get(n).title}」に出てこない（検索語: ${keys.join('、')}）`);
    }
  }

  // 5. 相互参照ガイドが最新か
  if (read('manuscripts/cross-reference-guide.md') !== crossrefGuide()) {
    problems.push('manuscripts/cross-reference-guide.md: 章や付録の一覧と合っていない（node scripts/check-structure.js crossref で作り直す）');
  }

  // 章の終わり方（2026-12-04〜）: 次の章への案内は、章末演習の最後の「### 次のステップ」の1か所にまとめ、
  // 「次の章では…」の文と「基礎課題が完了したら、次の章に進みましょう。」（第13章は「下巻に進みましょう。」）を置く。
  // ほかの場所に「次の第N章では」や「第N章「…」に進みましょう」を書かない。最後の章には置かない
  for (const c of chs) {
    const text = read(`manuscripts/${c.file}`);
    const last = c.n === chs[chs.length - 1].n;
    const tail = text.slice(text.lastIndexOf('\n## ') + 1);
    const step = tail.lastIndexOf('\n### 次のステップ\n');
    if (!last) {
      const after = step < 0 ? '' : tail.slice(step);
      if (step < 0 || /\n### /.test(after.slice(1)) || !/基礎課題が完了したら、(次の章|下巻)に進みましょう。\n*$/.test(after)) {
        problems.push(`${c.file}: 章の最後（章末演習の末尾）を「### 次のステップ」にし、次の章の案内と「基礎課題が完了したら、次の章に進みましょう。」で終える`);
      }
    }
    text.split('\n').forEach((line, i) => {
      if (/次の第\d+章/.test(line) || /第\d+章「[^」]+」に進みましょう/.test(line)) problems.push(`${c.file}:${i + 1}: 次の章への案内は「### 次のステップ」にまとめ、章の番号を書かずに「次の章」と書く`);
    });
  }

  // 実行結果の書き方: 「実行結果：」の行の次（空行を除く）は、言語を指定しないコードブロックにする（2026-12-04〜）。
  // GUIのように文字を出力しないプログラムは、「実行結果：」を付けずに「このプログラムを実行すると…」と文で説明する
  for (const f of fs.readdirSync(MS).filter((n) => n.endsWith('.md'))) {
    const lines = read(`manuscripts/${f}`).split('\n');
    let fence = false;
    lines.forEach((line, i) => {
      if (/^```/.test(line)) { fence = !fence; return; }
      if (fence || !/^実行結果[：:]\s*$/.test(line)) return;
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === '') j++;
      if (!/^```/.test(lines[j] || '')) problems.push(`manuscripts/${f}:${i + 1}: 「実行結果：」の次はコードブロックにする（文字を出力しないGUIなどは「実行結果：」を付けずに文で説明する）`);
    });
  }

  // 6. 絵文字を使わない（本文・付録・演習・サンプルコード）。✓✗★☆や⌘などの記号は使ってよい
  const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{20E3}]/u;
  const ALLOWED = new Set([...'✓✗★☆✔✘']);
  for (const dir of ['manuscripts', 'appendix', 'exercises', 'sample-code']) {
    for (const f of walk(dir, (p) => /\.(md|java|txt|html|properties|xml|gradle|json)$/.test(p))) {
      read(f).split('\n').forEach((line, i) => {
        const hit = [...line].find((ch) => EMOJI.test(ch) && !ALLOWED.has(ch));
        if (hit) problems.push(`${f}:${i + 1}: 絵文字「${hit}」を使っている（消すか、○・×・「注意:」などの文字にする）`);
      });
    }
  }

  if (problems.length) {
    console.log(problems.join('\n'));
    console.log(`\n問題: ${problems.length}件`);
    process.exit(1);
  }
  console.log(`構成の検査: 問題なし（章 ${chs.length}、付録 ${APPENDICES.length}）`);
}

/** 用語集の見出し語から、本文を探す検索語を作る（「Builder パターン」→ Builder パターン、Builderパターン、Builder） */
const GLOSSARY_ALIASES = {
  'Wrapper クラス': ['ボクシング', 'ラッパークラス'],
  'Lambda式': ['ラムダ式'],
  'Collections フレームワーク': ['コレクションフレームワーク'],
  'Factory パターン': ['ファクトリ'],
  'Builder パターン': ['ビルダーパターン'],
  'テキストブロック': ['"""'],
  'オブジェクト直列化': ['直列化', 'シリアライ'],
  'DI (Dependency Injection)': ['依存性の注入', '依存性注入'],
  'Singleton パターン': ['シングルトン'],
};
function glossaryKeys(term) {
  const keys = new Set([term, term.replace(/\s+/g, ''), ...(GLOSSARY_ALIASES[term] || [])]);
  for (const part of term.replace(/\(\)/g, '').split(/\s*[(（)）]\s*/)) {
    const p = part.trim();
    if (!p) continue;
    keys.add(p);
    keys.add(p.split(/\s+/)[0]);
    const s = p.replace(/\s*(クラス|インターフェイス|キーワード|メソッド|ブロック|フレームワーク|アクセス修飾子|パターン|ファイル|文)$/, '');
    if (s.length >= 2) keys.add(s);
  }
  return [...keys].filter((k) => k.length >= 2);
}
function found(key, text) {
  if (/^[@A-Za-z0-9_.-]+$/.test(key)) {
    const re = new RegExp(`(?<![A-Za-z0-9_])${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9_])`, key.length > 3 ? 'i' : '');
    return re.test(text);
  }
  return text.includes(key);
}

if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === 'crossref') {
    fs.writeFileSync(path.join(MS, 'cross-reference-guide.md'), crossrefGuide());
    console.log('manuscripts/cross-reference-guide.md を生成しました');
  } else check();
}

module.exports = { chapters, crossrefGuide };
