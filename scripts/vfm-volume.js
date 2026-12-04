/**
 * 巻（BOOK_VOLUME、scripts/book-volumes.js）ごとに原稿の一部を出し分ける。
 *
 * - class="volume-1"・"volume-2"・"volume-all" を付けた要素は、その巻のときだけ残す
 *   （volume-all は2冊を合わせた版だけ）。classのない要素はどの巻にも出す
 * - 見出しに付けたとき（`### 下巻を読み始める前に {.volume-2 .volume-all}`）は、見出しから次の見出しまでの
 *   節（VFMが作る section）を丸ごと出し分ける。VFMは見出しで節を区切るので、見出しを <div> で囲んでも節は囲めない
 * - 目次（.book-toc）から、その巻にない章・付録の項目を取り除き、項目のなくなった部の見出しも取り除く
 * - その巻にない原稿へのリンク（chapter15-*.md など）は、リンクを外して文字だけにする
 *   （PDFでは開けないURLになり、EPUBでは壊れたリンクになるため）
 * - 索引（.index-page）の参照先から、その巻にない章・付録を取り除き、参照先がなくなった語も取り除く
 * - 相互参照ガイドから、その巻にない章の節を取り除く
 * - BOOK_CHAPTERS で章を選んだときは、選ばなかった章も「その巻にない章」として扱う（scripts/book-volumes.js）
 * - <span data-appendix-range="1"></span> を、その巻に載せる付録の範囲（「付録A〜P」）に置き換える
 *   （付録の文字は登録表 scripts/appendices.js の並びで変わるので、原稿に文字を書かない）
 *
 * 索引の参照先は vfm-index-entries.js が span.index-refs に分けたあとで読むので、
 * vfm-section-label.js ではそれより後ろ、本の中のリンクを .html に直す vfm-links.js より前に組み込む。
 */
const { VOLUMES, currentVolume, fileInVolume, refInVolume, selectedChapters } = require('./book-volumes.js');
const { letterRange } = require('./appendices.js');

const classesOf = (node) => {
  const c = node.properties && node.properties.className;
  return Array.isArray(c) ? c : typeof c === 'string' ? c.split(/\s+/) : [];
};
const isElement = (node, tagName) => node.type === 'element' && (!tagName || node.tagName === tagName);
const textOf = (node) => (node.type === 'text' ? node.value : (node.children || []).map(textOf).join(''));

function findAll(node, predicate, found = []) {
  if (predicate(node)) found.push(node);
  for (const child of node.children || []) findAll(child, predicate, found);
  return found;
}

/** predicate に当てはまる子孫を取り除く（取り除いた要素の中は見ない） */
function removeAll(node, predicate) {
  if (!node.children) return;
  node.children = node.children.filter((child) => !predicate(child));
  for (const child of node.children) removeAll(child, predicate);
}

/** 本の中の原稿へのリンク先のファイル名（chapter15-multithreading.md#... → chapter15-multithreading.md） */
function linkedFile(node) {
  const href = node.properties && node.properties.href;
  const m = typeof href === 'string' && href.match(/^([\w-]+\.md)(#.*)?$/);
  return m ? m[1] : null;
}

function filterToc(tree, volume) {
  for (const toc of findAll(tree, (n) => isElement(n) && classesOf(n).includes('book-toc'))) {
    removeAll(toc, (n) => {
      if (!isElement(n, 'li')) return false;
      const a = findAll(n, (x) => isElement(x, 'a') && linkedFile(x))[0];
      return a && !fileInVolume(linkedFile(a), volume);
    });
    // 項目がなくなった部（section > h3 + ul）を取り除く。外側の section から順に見る
    removeAll(toc, (n) => {
      if (!isElement(n, 'section')) return false;
      const lists = findAll(n, (x) => isElement(x, 'ul') || isElement(x, 'ol'));
      return lists.length > 0 && lists.every((list) => !findAll(list, (x) => isElement(x, 'li')).length);
    });
  }
}

function unwrapLinks(node, volume) {
  if (!node.children) return;
  node.children = node.children.flatMap((child) => {
    if (isElement(child, 'a') && linkedFile(child) && !fileInVolume(linkedFile(child), volume)) {
      return child.children || [];
    }
    return [child];
  });
  for (const child of node.children) unwrapLinks(child, volume);
}

function filterIndex(tree, volume) {
  for (const page of findAll(tree, (n) => isElement(n) && classesOf(n).includes('index-page'))) {
    removeAll(page, (n) => {
      if (!isElement(n, 'li')) return false;
      const refs = findAll(n, (x) => isElement(x, 'span') && classesOf(x).includes('index-refs'))[0];
      if (!refs) return false;
      const kept = textOf(refs).split('、').map((s) => s.trim()).filter((s) => s && refInVolume(s, volume));
      if (!kept.length) return true;
      refs.children = [{ type: 'text', value: kept.join('、') }];
      return false;
    });
    removeAll(page, (n) => isElement(n, 'section') && classesOf(n).includes('level3')
      && !findAll(n, (x) => isElement(x, 'li')).length);
  }
}

function filterCrossReference(tree, volume) {
  const h1 = findAll(tree, (n) => isElement(n, 'h1'))[0];
  if (!h1 || textOf(h1).trim() !== '章と付録の相互参照ガイド') return;
  removeAll(tree, (n) => {
    if (!isElement(n, 'section')) return false;
    const h3 = (n.children || []).find((x) => isElement(x, 'h3'));
    const m = h3 && textOf(h3).match(/^第(\d+)章/);
    return Boolean(m) && !refInVolume(m[0], volume);
  });
}

function fillAppendixRanges(tree) {
  for (const node of findAll(tree, (n) => isElement(n) && n.properties && 'dataAppendixRange' in n.properties)) {
    const v = VOLUMES[node.properties.dataAppendixRange];
    if (v) node.children = [{ type: 'text', value: `付録${letterRange(v.appendices)}` }];
  }
}

function rehypeVolume() {
  const volume = currentVolume();
  return (tree) => {
    fillAppendixRanges(tree);
    const hidden = (n) => {
      if (!isElement(n)) return false;
      const marks = classesOf(n).filter((c) => /^volume-(1|2|all)$/.test(c));
      return marks.length > 0 && !marks.includes(`volume-${volume}`);
    };
    const firstHeading = (n) => (n.children || []).find((c) => isElement(c) && /^h[1-6]$/.test(c.tagName));
    removeAll(tree, (n) => hidden(n) || (isElement(n, 'section') && Boolean(firstHeading(n)) && hidden(firstHeading(n))));
    // 2冊を合わせた版でも、BOOK_CHAPTERS で章を選んだときは目次などを選んだ章に合わせる
    if (volume === 'all' && !selectedChapters()) return;
    filterToc(tree, volume);
    unwrapLinks(tree, volume);
    filterIndex(tree, volume);
    filterCrossReference(tree, volume);
  };
}

module.exports = { rehypeVolume };
