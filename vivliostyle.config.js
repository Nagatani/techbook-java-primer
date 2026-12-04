const markdownFiles = [
  'table-of-contents.md',
  'preface.md',
  'chapter01-introduction.md',
  'chapter02-getting-started.md',
  'chapter03-oop-basics.md',
  'chapter04-classes-and-instances.md',
  'chapter05-inheritance-and-polymorphism.md',
  'chapter06-immutability-and-final.md',
  'chapter07-abstract-classes-and-interfaces.md',
  'chapter08-special-classes.md',
  'chapter09-collections.md',
  'chapter10-generics.md',
  'chapter11-lambda-and-functional-interfaces.md',
  'chapter12-advanced-collections.md',
  'chapter13-exception-handling.md',
  'chapter14-file-io.md',
  'chapter15-multithreading.md',
  'chapter16-network-programming.md',
  'chapter17-gui-basics.md',
  'chapter18-event-basics.md',
  'chapter19-event-advanced.md',
  'chapter20-advanced-gui.md',
  'chapter21-unit-testing.md',
  'chapter22-documentation-and-libraries.md',
  'chapter23-build-and-deploy.md',
  'chapter24-database-programming.md',
  'chapter25-integrated-project-design.md',
  'chapter26-integrated-project-technology.md',
  // 付録（並び・文字・載せる巻は scripts/appendices.js の登録表で決まる）
  'appendix-index.md', // 付録一覧
  ...require('./scripts/appendices.js').APPENDICES.map((a) => a.file),
  'cross-reference-guide.md',
  'glossary.md',
  'colophon.md',
];

// 章の中のセクション見出し（h2）に章番号を付ける（表示はテーマのh2::before）
const { documentProcessor } = require('./scripts/vfm-section-label.js');

// 版（BOOK_EDITION）: alpha は執筆中のALPHA版（既定）、release は出版する正規版、
// lecture は講義で履修者に配る講義用の版（配布先は BOOK_LECTURE。docs/publishing/08-lecture.md）。
// 表紙・奥付の出し分けは scripts/vfm-edition.js、PDFの名前は下の output
const { currentEdition } = require('./scripts/vfm-edition.js');
const edition = currentEdition();

// 出力先（BOOK_TARGET）: pdf は通常のPDF（既定）、kdp はAmazon KDPのペーパーバックの本文PDF、
// epub は電子書籍（scripts/vfm-epub.js）。kdp は正規版（BOOK_EDITION=release）で作る。
// epub は正規版が既定で、BOOK_EDITION=alpha でALPHA版も作れる。
// kdp では1ページ目を白地の本扉にし（kdp-title-theme.css）、のどを広げる（kdp-theme.css）。
// epub では紙面のテーマを使わず epub-theme.css だけを当て、表紙を画像にし（scripts/epub-assets.js が作る）、
// 目次を原稿（table-of-contents.md）ではなくVivliostyleが作るもの（リーダーの目次にも使われる）にする。
const { currentTarget } = require('./scripts/vfm-epub.js');
const target = currentTarget();
if (target === 'kdp' && edition !== 'release') {
  throw new Error(`BOOK_TARGET=${target} は BOOK_EDITION=release と組み合わせてください（npm run build:${target}）`);
}
if (target === 'epub' && edition === 'lecture') {
  throw new Error('講義用の版（BOOK_EDITION=lecture）はPDFだけを作ります（npm run build:lecture）');
}
// my-theme のディレクトリ（package.json があるパッケージ）の外に置く。中に置くとパッケージ全体がEPUBに入る
const EPUB_THEME = './theme/epub-theme.css';
// KDP向けのテーマを各文書のテーマの後ろに重ねる。EPUBではどの文書も epub-theme.css だけにする
const withTarget = (theme) => {
  if (target === 'epub') return EPUB_THEME;
  if (target !== 'kdp') return theme;
  return [...(Array.isArray(theme) ? theme : [theme]), './theme/my-theme/kdp-theme.css'];
};
// 巻（BOOK_VOLUME）: 1 は上巻、2 は下巻、all は2冊を合わせた1冊（既定。プレビュー・検査に使う）。
// 巻ごとの章と付録は scripts/book-volumes.js。PDFとEPUBは scripts/build-volumes.js が巻ごとに作る
const { VOLUMES, currentVolume, fileInVolume, selectedChapters } = require('./scripts/book-volumes.js');
const volume = currentVolume();
// BOOK_CHAPTERS で章を選んだときは、ファイル名に章の指定を入れる（-ch1-5,7 → -ch1-5_7）
const chapterSuffix = selectedChapters() ? `-ch${process.env.BOOK_CHAPTERS.replace(/\s/g, '').replaceAll(',', '_')}` : '';
const volumeSuffix = (volume === 'all' ? '' : `-vol${volume}`) + chapterSuffix;
const outputPath = {
  kdp: `./output/techbook-java-primer-kdp${volumeSuffix}.pdf`,
  epub: `./output/techbook-java-primer${volumeSuffix}.epub`,
  pdf: edition === 'alpha'
    ? `./output/techbook-java-primer${volumeSuffix}.pdf`
    : `./output/techbook-java-primer-${edition}${volumeSuffix}.pdf`,
}[target];

// 前付け（表紙・目次・はじめに）のノンブルはローマ数字にし、本文は巻の最初の章を1ページとして数え直す
// はじめに（preface.md）は両方の巻に入れる（本全体の考え方・構成・読み方・GitHubリポジトリ）
const frontMatter = ['table-of-contents.md', 'preface.md'];
// 巻の最初の章（下巻は第14章）
const volumeFiles = markdownFiles.filter((file) => fileInVolume(file, volume));
const bodyStart = volumeFiles.find((file) => file.startsWith('chapter'));

// 表紙と目次
const frontEntries = target === 'epub'
  ? [
    { rel: 'cover', title: '表紙', imageSrc: 'images/epub/cover.jpg', imageAlt: '表紙', theme: EPUB_THEME },
    { rel: 'contents', title: '目次', theme: EPUB_THEME },
  ]
  : [{
    path: 'cover.md',
    title: target === 'kdp' ? '扉' : '表紙',
    theme: target === 'kdp'
      ? ['./theme/my-theme/cover-theme.css', './theme/my-theme/kdp-title-theme.css']
      : './theme/my-theme/cover-theme.css'
  }];
// EPUBの目次はVivliostyleが作るので、原稿の目次は入れない（はじめには入れる）
const bodyFiles = target === 'epub' ? volumeFiles.filter((file) => file !== 'table-of-contents.md') : volumeFiles;

module.exports = {
  title: '大学2年生のための実践的プログラミング入門 オブジェクト指向言語 Java'
    + (volume === 'all' ? '' : ` ${VOLUMES[volume].name} ${VOLUMES[volume].title}`),
  author: 'Hidehiro Nagatani',
  language: 'ja',
  size: 'B5',
  theme: target === 'epub' ? EPUB_THEME : './theme/my-theme',
  entry: [
    ...frontEntries,
    ...bodyFiles.map(file => {
      // 用語集に専用CSSを適用
      // ファイルで指定すると（'./theme/my-theme/glossary-theme.css'）そのCSSだけが作業用ディレクトリに写され、
      // fonts/ がないため @font-face の書体が404になる。パッケージの中のCSSとして読み込む
      if (file === 'glossary.md') {
        return {
          path: file,
          theme: withTarget({ specifier: './theme/my-theme', import: 'glossary-theme.css' })
        };
      }
      if (frontMatter.includes(file)) {
        return { path: file, theme: withTarget(['./theme/my-theme', './theme/my-theme/frontmatter-theme.css']) };
      }
      if (file === bodyStart) {
        return { path: file, theme: withTarget(['./theme/my-theme', './theme/my-theme/body-start-theme.css']) };
      }
      // その他は通常のテーマを使用
      return target === 'pdf'
        ? { path: file }
        : { path: file, theme: withTarget('./theme/my-theme') };
    })
  ],
  ...(target === 'epub' ? {
    // リーダーの目次（nav）と本の中の目次。章（h1）と節（h2）まで載せる
    toc: { title: '目次', sectionDepth: 2 },
    // src は entryContext（manuscripts）から見たパスにする（設定ファイルからのパスだとEPUBの中で表紙画像と結び付かない）
    cover: { src: 'images/epub/cover.jpg', name: '表紙' },
    // 図はPNG（images/epub/）を使うので、元のSVGと表紙の模様は入れない
    // 分冊のときは、ほかの巻の章の図（images/epub/diagrams/chapterXX-*.png）も入れない
    copyAsset: {
      excludes: [
        'images/diagrams/**',
        'images/cover-motif.svg',
        ...(volume === 'all' ? [] : Object.values(VOLUMES).flatMap((v) => v.chapters)
          .filter((n) => !VOLUMES[volume].chapters.includes(n))
          .map((n) => `images/epub/diagrams/chapter${String(n).padStart(2, '0')}-*`)),
      ],
    },
    // EPUBには作業用ディレクトリの中身がそのまま入る。PDFのビルドが残したファイルが混ざらないように
    // 専用のディレクトリを使い、scripts/epub-assets.js がビルドの前に空にする
    workspaceDir: '.vivliostyle-epub',
  } : {}),

  documentProcessor,
  entryContext: './manuscripts',
  output: target === 'epub' ? { path: outputPath, format: 'epub' } : outputPath
};