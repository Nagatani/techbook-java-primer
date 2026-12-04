/**
 * 付録の登録表（2026-12-02〜）。付録の並び・題名・載せる巻・関連する章の正はこのファイルにする。
 *
 * - 付録の文字（付録A、付録B…）は、この表の並び順で決まる（先頭がA）。ディレクトリ名と原稿のファイル名には
 *   文字を入れず、slug を使う（appendix/<slug>/、manuscripts/appendix-<slug>.md）。並べ替えても移動は要らない
 * - 並びは、上巻の付録を関連する章の順に並べ、両方の巻に載せる付録（よくあるエラー）を上巻の最後に置き、
 *   続けて下巻の付録を関連する章の順に並べる。こうすると、どちらの巻でも付録の文字が連続し、本文の順に並ぶ
 * - 並べ替えたり付録を足したりしたら `node scripts/appendix.js renumber` を動かす。原稿の見出し（<b>付録X</b>）に
 *   書かれたいまの文字と、この表から決まる新しい文字を比べ、本文・付録・演習・docs の「付録X」を書き換える
 * - `npm run check:structure` が、原稿の見出し・GitHubのREADMEの見出し・本文の「付録X「題名」」・目次が
 *   この表と合っているかを検査し、相互参照ガイドをこの表の関連する章から作る。関連する章の本文には、
 *   その付録への案内（「付録X」の注釈など）が必要で、本文が案内している章は関連する章に入れる
 * - 章で初めてその付録を案内する段落には「付録X「題名」」とURL（appendix/<slug>/）を置く（check:structure が検査する）
 *
 * 項目:
 *   slug       ディレクトリ名（appendix/<slug>/）と原稿のファイル名（manuscripts/appendix-<slug>.md）
 *   title      題名（原稿の見出しの <span> と同じ）
 *   volume     載せる巻（1: 上巻、2: 下巻、'both': 両方）
 *   chapters   関連する章（相互参照ガイドと、並び順の目安に使う）
 *   deepDive   JDKの内部を観察して確かめる付録（claims.yml と verify/ を持ち、check:deep-dive の対象）
 *   allChapters  全章から案内する付録（よくあるエラー）。相互参照ガイドの章ごとの一覧には出さず、本文の案内の検査から外す
 */
const APPENDICES = [
  // 上巻（第1〜13章）
  { slug: 'environment-setup', title: '開発環境の構築', volume: 1, chapters: [1, 2, 22] },
  { slug: 'jvm-architecture', title: 'JVMアーキテクチャとバイトコード', volume: 1, chapters: [1, 2], deepDive: true },
  { slug: 'language-advanced', title: 'オブジェクト指向と言語機能の発展的な内容', volume: 1, chapters: [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15] },
  { slug: 'programming-paradigms', title: 'プログラミングパラダイム', volume: 1, chapters: [3, 11], deepDive: true },
  { slug: 'software-design-principles', title: 'ソフトウェア設計原則', volume: 1, chapters: [3, 4, 5, 6, 7, 25], deepDive: true },
  { slug: 'theoretical-foundations', title: 'ソフトウェア工学の理論的基盤', volume: 1, chapters: [3, 4, 5, 7, 13, 15, 25] },
  { slug: 'virtual-method-table', title: '仮想メソッドテーブル', volume: 1, chapters: [5], deepDive: true },
  { slug: 'immutability-patterns', title: '不変性の設計パターン', volume: 1, chapters: [6], deepDive: true },
  { slug: 'interface-evolution', title: 'インターフェイスの進化', volume: 1, chapters: [7], deepDive: true },
  { slug: 'records-dop', title: 'レコードとデータ指向プログラミング', volume: 1, chapters: [8], deepDive: true },
  { slug: 'enum-patterns', title: 'Enumの高度な活用', volume: 1, chapters: [8], deepDive: true },
  { slug: 'collection-internals', title: 'コレクションの内部実装', volume: 1, chapters: [9], deepDive: true },
  { slug: 'type-erasure-patterns', title: '型消去とジェネリクス', volume: 1, chapters: [10], deepDive: true },
  { slug: 'stream-api-internals', title: 'Stream APIの内部実装', volume: 1, chapters: [12], deepDive: true },
  { slug: 'exception-performance', title: '例外処理のパフォーマンス', volume: 1, chapters: [13], deepDive: true },
  // 両方の巻（上巻の最後、下巻の最初）
  { slug: 'common-errors', title: 'Javaのよくあるエラーと対処法', volume: 'both', chapters: [], allChapters: true },
  // 下巻（第14〜26章）
  { slug: 'nio2-advanced', title: 'NIO.2の高度な機能', volume: 2, chapters: [14], deepDive: true },
  { slug: 'java-memory-model', title: 'Javaメモリモデル', volume: 2, chapters: [15], deepDive: true },
  { slug: 'advanced-patterns', title: '並行処理とネットワークの発展的なパターン', volume: 2, chapters: [13, 15, 16] },
  { slug: 'swing-advanced', title: 'Swingの発展的な機能', volume: 2, chapters: [19, 20] },
  { slug: 'testing-strategies', title: 'テスト戦略', volume: 2, chapters: [21, 26], deepDive: true },
  { slug: 'build-and-deploy', title: '高度なビルドとデプロイメント技術', volume: 2, chapters: [22, 23, 26] },
  { slug: 'library-examples', title: '外部ライブラリの使用例', volume: 2, chapters: [22, 24, 26] },
].map((a, i) => ({ ...a, letter: String.fromCharCode(65 + i), file: `appendix-${a.slug}.md`, dir: `appendix/${a.slug}` }));

const byLetter = new Map(APPENDICES.map((a) => [a.letter, a]));
const bySlug = new Map(APPENDICES.map((a) => [a.slug, a]));
const byFile = new Map(APPENDICES.map((a) => [a.file, a]));

/** 巻（'1'・'2'）に載せる付録か */
const inVolume = (a, volume) => a.volume === 'both' || String(a.volume) === String(volume);

/** 文字の範囲（付録A〜P）を返す */
function letterRange(list) {
  return list.length > 1 ? `${list[0].letter}〜${list[list.length - 1].letter}` : list[0].letter;
}

module.exports = { APPENDICES, byLetter, bySlug, byFile, inVolume, letterRange };
