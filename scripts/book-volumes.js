/**
 * 本を上巻・下巻の2冊に分ける（2026-12-01〜）。
 *
 * 巻は環境変数 BOOK_VOLUME で選ぶ（vivliostyle.config.js と scripts/vfm-volume.js が読む）。
 *   1    上巻「言語とオブジェクト指向編」（第1〜13章、付録A・B・C・E・I）
 *   2    下巻「アプリケーション開発編」（第14〜26章、付録D・E・F・G・H）
 *   all  2冊を合わせた1冊（既定）。Web版（build4web）とプレビュー、検査に使う
 *
 * 章の番号は2冊を通して付ける（サンプルコードの番号、演習のディレクトリ、GitHubのURLを変えない）。
 * 付録は関係する章の多い巻に載せ、付録E（章ごとのよくあるエラー）は両方に載せる。
 * PDFとEPUBは巻ごとに作る（scripts/build-volumes.js が巻の数だけVivliostyleを呼ぶ）。
 */

const VOLUMES = {
  1: {
    name: '上巻',
    title: '言語とオブジェクト指向編',
    chapters: range(1, 13),
    appendices: ['A', 'B', 'C', 'E', 'I'],
  },
  2: {
    name: '下巻',
    title: 'アプリケーション開発編',
    chapters: range(14, 26),
    appendices: ['D', 'E', 'F', 'G', 'H'],
  },
};
const VOLUME_IDS = ['1', '2', 'all'];

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function currentVolume() {
  const volume = process.env.BOOK_VOLUME || 'all';
  if (!VOLUME_IDS.includes(volume)) {
    throw new Error(`BOOK_VOLUME は ${VOLUME_IDS.join('・')} のどれかを指定してください（指定: ${volume}）`);
  }
  return volume;
}

/**
 * 原稿のファイル（chapter05-*.md、appendix-b-*.md など）がその巻に入るか。
 * 章でも付録でもないファイル（目次・付録一覧・相互参照ガイド・索引・奥付）はどの巻にも入る
 */
function fileInVolume(file, volume = currentVolume()) {
  if (volume === 'all') return true;
  const v = VOLUMES[volume];
  const chapter = file.match(/^chapter(\d+)-/);
  if (chapter) return v.chapters.includes(Number(chapter[1]));
  const appendix = file.match(/^appendix-([a-z])-/);
  if (appendix) return v.appendices.includes(appendix[1].toUpperCase());
  return true;
}

/** 「第5章」「付録B.06」の参照先がその巻にあるか */
function refInVolume(ref, volume = currentVolume()) {
  if (volume === 'all') return true;
  const v = VOLUMES[volume];
  const chapter = ref.match(/第(\d+)章/);
  if (chapter) return v.chapters.includes(Number(chapter[1]));
  const appendix = ref.match(/付録([A-Z])/);
  if (appendix) return v.appendices.includes(appendix[1]);
  return true;
}

module.exports = { VOLUMES, VOLUME_IDS, currentVolume, fileInVolume, refInVolume };
