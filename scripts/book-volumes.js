/**
 * 本を上巻・下巻の2冊に分ける（2026-12-01〜）。
 *
 * 巻は環境変数 BOOK_VOLUME で選ぶ（vivliostyle.config.js と scripts/vfm-volume.js が読む）。
 *   1    上巻「言語とオブジェクト指向編」（第1〜13章と、volume が 1 か both の付録）
 *   2    下巻「アプリケーション開発編」（第14〜26章と、volume が 2 か both の付録）
 *   all  2冊を合わせた1冊（既定）。プレビュー、HTML（build4web）、検査に使う
 *
 * 章の番号は2冊を通して付ける（サンプルコードの番号、演習のディレクトリ、GitHubのURLを変えない）。
 * 付録をどの巻に載せるかは、付録の登録表（scripts/appendices.js）の volume で決める。
 * PDFとEPUBは巻ごとに作る（scripts/build-volumes.js が巻の数だけVivliostyleを呼ぶ）。
 *
 * 章を選ぶ（2026-12-04〜、講義用の版で使う）: 環境変数 BOOK_CHAPTERS に「1-5,7」のように章の番号を書くと、
 * 巻の中のその章だけを入れる。目次・索引・相互参照ガイド・リンクの出し分けも、選んだ章に合わせる
 * （どれも fileInVolume・refInVolume を通るため）。付録はその巻のものをすべて入れる。
 */

const { APPENDICES, byFile, byLetter, inVolume } = require('./appendices.js');

const VOLUMES = {
  1: {
    name: '上巻',
    title: '言語とオブジェクト指向編',
    chapters: range(1, 13),
  },
  2: {
    name: '下巻',
    title: 'アプリケーション開発編',
    chapters: range(14, 26),
  },
};
for (const [id, v] of Object.entries(VOLUMES)) v.appendices = APPENDICES.filter((a) => inVolume(a, id));
const VOLUME_IDS = ['1', '2', 'all'];

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** BOOK_CHAPTERS（「1-5,7」）で選んだ章の番号の集合。指定がなければ null */
function selectedChapters(spec = process.env.BOOK_CHAPTERS) {
  if (!spec || !spec.trim()) return null;
  const chapters = new Set();
  for (const part of spec.split(',').map((x) => x.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:-(\d+))?$/);
    const from = m && Number(m[1]);
    const to = m && Number(m[2] || m[1]);
    if (!m || from < 1 || to > 26 || from > to) {
      throw new Error(`BOOK_CHAPTERS は「1-5,7」のように1〜26の章の番号で書いてください（指定: ${spec}）`);
    }
    for (const n of range(from, to)) chapters.add(n);
  }
  return chapters;
}

/** その巻に入る章の番号（BOOK_CHAPTERS で選んだときは、その中の章だけ） */
function chaptersOf(volume) {
  const all = volume === 'all' ? range(1, 26) : VOLUMES[volume].chapters;
  const selected = selectedChapters();
  return selected ? all.filter((n) => selected.has(n)) : all;
}

function currentVolume() {
  const volume = process.env.BOOK_VOLUME || 'all';
  if (!VOLUME_IDS.includes(volume)) {
    throw new Error(`BOOK_VOLUME は ${VOLUME_IDS.join('・')} のどれかを指定してください（指定: ${volume}）`);
  }
  return volume;
}

/**
 * 原稿のファイル（chapter05-*.md、appendix-jvm-architecture.md など）がその巻に入るか。
 * 章でも付録でもないファイル（目次・付録一覧・相互参照ガイド・索引・奥付）はどの巻にも入る
 */
function fileInVolume(file, volume = currentVolume()) {
  const chapter = file.match(/^chapter(\d+)-/);
  if (chapter) return chaptersOf(volume).includes(Number(chapter[1]));
  if (volume === 'all') return true;
  const v = VOLUMES[volume];
  const appendix = byFile.get(file);
  if (appendix) return v.appendices.includes(appendix);
  return true;
}

/** 「第5章」「付録L」の参照先がその巻にあるか */
function refInVolume(ref, volume = currentVolume()) {
  const chapter = ref.match(/第(\d+)章/);
  if (chapter) return chaptersOf(volume).includes(Number(chapter[1]));
  if (volume === 'all') return true;
  const v = VOLUMES[volume];
  const appendix = ref.match(/付録([A-Z])/);
  if (appendix) return v.appendices.includes(byLetter.get(appendix[1]));
  return true;
}

module.exports = { VOLUMES, VOLUME_IDS, currentVolume, fileInVolume, refInVolume, selectedChapters, chaptersOf };
