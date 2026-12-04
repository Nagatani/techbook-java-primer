/**
 * 版（エディション）ごとに原稿の一部を出し分ける。
 *
 * 版は環境変数 BOOK_EDITION で選ぶ（vivliostyle.config.js が読む）。
 *   alpha   執筆中のALPHA版（既定。配布しない）
 *   release 電子版・オンデマンド印刷で出版する正規版
 *   lecture 大学の講義で履修者だけに配る講義用の版（2026-12-04〜）。配布先を環境変数 BOOK_LECTURE に書く
 *           （BOOK_LECTURE="○○大学 ○○演習 2027年度"）。手順は docs/publishing/08-lecture.md
 *
 * 原稿では、1つの版だけに出す要素に class="edition-alpha"・"edition-release"・"edition-lecture" を付ける
 * （表紙の「ALPHA VERSION」の表示、奥付の発行日など）。選ばれていない版の要素はHTMLから取り除く。
 * あわせて、<span data-build-date></span> をビルドした日付（2026年11月16日）に、
 * <span data-build-year></span> をビルドした年に、<span data-lecture-label></span> を BOOK_LECTURE に置き換える。
 * 講義用の版では、表紙を除くすべてのページの下中央に、配布先と「再配布禁止」の文字を入れる
 * （テーマでは使っていない @bottom-center に、文書ごとに <style> を足して出す）。
 */

const EDITIONS = ['alpha', 'release', 'lecture'];

function currentEdition() {
  const edition = process.env.BOOK_EDITION || 'alpha';
  if (!EDITIONS.includes(edition)) {
    throw new Error(`BOOK_EDITION は ${EDITIONS.join('・')} のどれかを指定してください（指定: ${edition}）`);
  }
  if (edition === 'lecture') lectureLabel();
  return edition;
}

/** 講義用の版の配布先（BOOK_LECTURE）。指定がなければ止める */
function lectureLabel() {
  const label = (process.env.BOOK_LECTURE || '').trim();
  if (!label) {
    throw new Error('講義用の版（BOOK_EDITION=lecture）は、配布先を BOOK_LECTURE に書いてください'
      + '（例: BOOK_LECTURE="○○大学 ○○演習 2027年度" npm run build:lecture）');
  }
  if (/["\\\n]/.test(label)) throw new Error('BOOK_LECTURE に「"」「\\」と改行は使えません');
  return label;
}

/** 講義用の版で、ページの下中央に出す文字 */
function lectureFooter() {
  return `${lectureLabel()}　講義資料・再配布禁止`;
}

const findAll = (node, predicate, found = []) => {
  if (predicate(node)) found.push(node);
  for (const child of node.children || []) findAll(child, predicate, found);
  return found;
};

/** 講義用の版: 表紙でない文書に、ページの下中央の文字を出す <style> を足す */
function addLectureFooter(tree) {
  const isCover = findAll(tree, (n) => n.type === 'element' && classesOf(n).includes('cover-page')).length > 0;
  if (isCover) return;
  const text = lectureFooter();
  // 章の最初のページ（:nth(1)）はテーマが content: none にしているので、同じ指定で上書きする
  const box = `@bottom-center { content: "${text}"; font-size: 8Q; color: #868e96; letter-spacing: 0.05em; }`;
  const css = `@page { ${box} } @page:nth(1) { ${box} }`;
  const style = { type: 'element', tagName: 'style', properties: { dataLectureFooter: '' }, children: [{ type: 'text', value: css }] };
  const [head] = findAll(tree, (n) => n.type === 'element' && n.tagName === 'head');
  (head || tree).children.push(style);
}

const classesOf = (node) => {
  const c = node.properties && node.properties.className;
  return Array.isArray(c) ? c : typeof c === 'string' ? c.split(/\s+/) : [];
};

function rehypeEdition() {
  const edition = currentEdition();
  const now = new Date();
  const date = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
  const year = String(now.getFullYear());
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.filter((child) => {
      if (child.type !== 'element') return true;
      const other = classesOf(child).find((c) => c.startsWith('edition-') && c !== `edition-${edition}`);
      return !other;
    });
    for (const child of node.children) {
      if (child.type !== 'element') continue;
      const p = child.properties || {};
      if ('dataBuildDate' in p) child.children = [{ type: 'text', value: date }];
      else if ('dataLectureLabel' in p) child.children = [{ type: 'text', value: edition === 'lecture' ? lectureLabel() : '' }];
      else if ('dataBuildYear' in p) child.children = [{ type: 'text', value: year }];
      else walk(child);
    }
  };
  return (tree) => {
    walk(tree);
    if (edition === 'lecture') addLectureFooter(tree);
  };
}

module.exports = { rehypeEdition, currentEdition, lectureLabel, EDITIONS };
