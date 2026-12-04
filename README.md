# techbook-java-primer

大学2年生のための実践的プログラミング入門 オブジェクト指向言語 Java

## 本文の公開について

本文のWeb版（GitHub Pages）の公開は、2026-12-04にやめました。本は書籍として出版する予定です。
GitHub Pagesでは、正誤表やサンプルコードの案内を置いたサポートサイト（`https://nagatani.github.io/techbook-java-primer/`、元のファイルは`site/`）を公開します。
サンプルコード（`sample-code/`）、付録の資料（`appendix/`）、演習（`exercises/`）は、このリポジトリで引き続き公開します。

## ライセンス

書籍の文章・図・表紙と`docs/`の文書は著作権で保護されています（All Rights Reserved）。`sample-code/`・`appendix/`・`exercises/`のソースコードとビルドの設定ファイル、本を作る仕組み（`scripts/`、表紙のデザインを除く`theme/`、設定ファイル）はMITライセンスです。詳しくは`LICENSE`と`LICENSE-CODE`を参照してください。

## 開発環境

- Node.js 22.12以上（`@vivliostyle/cli` 11の要件。CIは24を使う）
- JDK 25（サンプルコード・付録・演習のコードの検査に使う）

### セットアップ

```
npm ci
git config core.hooksPath scripts/git-hooks
```

2行目で、共有のpre-commitフック（`scripts/git-hooks/pre-commit`）を有効にします。
コミットのたびに、章・演習・付録・用語集・相互参照ガイドの食い違い（`npm run check:structure`）と、CLAUDE.mdのルール違反を1秒ほどで検査し、問題があればコミットを止めます。
誤検出でコミットが止まった場合は、`--no-verify`で省かずに検査スクリプトを直してください。

pushとプルリクエストでは、GitHub Actions（`.github/workflows/check.yml`）が、構成の食い違い（`check:structure`）に加えて、索引と要約、サンプルコードの抜粋とコンパイル、付録・演習のコードのコンパイル、図の元データと画像の対応を検査します。
サンプルコードの実行結果の照合、付録・演習のテスト、textlintは参考として実行します。
検査のコマンドの一覧は`CLAUDE.md`の「Commands」にあります。

## ビルドコマンド

### build
PDF形式で書籍を生成します。執筆中のALPHA版（表紙に「ALPHA VERSION」、奥付にビルドした日付）になります。出力先: `output/techbook-java-primer-vol1.pdf`（上巻）・`output/techbook-java-primer-vol2.pdf`（下巻）

```
npm run build
```

### build:release
出版する正規版（電子版・オンデマンド印刷）のPDFを生成します。表紙のALPHA版の表示を外し、奥付を発行日の形にします。出力先: `output/techbook-java-primer-release-vol1.pdf`・`-vol2.pdf`

```
npm run build:release
```

本は上巻（第1〜13章）と下巻（第14〜26章）の2冊に分けており、PDFとEPUBのコマンドは2冊を順に作ります（`scripts/build-volumes.js`）。片方だけを作るときは`npm run build -- --volume 2`のように指定します。巻ごとの章と付録は`scripts/book-volumes.js`にあります。

版は環境変数`BOOK_EDITION`（`alpha`か`release`）で選びます。原稿の中で片方の版だけに出す要素には`class="edition-alpha"`か`class="edition-release"`を付けます（`scripts/vfm-edition.js`）。

### build:kdp
Amazon KDPのペーパーバック（オンデマンド印刷）に入稿する本文のPDFを、正規版で生成します。出力先: `output/techbook-java-primer-kdp-vol1.pdf`・`-vol2.pdf`

```
npm run build:kdp
```

KDPの入稿条件に合わせて、通常のPDFと次の点を変えています（`theme/my-theme/kdp-theme.css`・`kdp-title-theme.css`）。

- 1ページ目を紺の表紙から白地の本扉にする。表紙はKDPに別のファイルで入稿する
- 裁ち落としなし、トンボなしで、判型はB5（176×250mm）のまま。KDPでは判型を「カスタム」で176×250mmと指定する
- のどを21mm、小口を14mmにする。KDPはのどの最小値をページ数で決めており、301〜500ページでは15.9mm、501〜700ページでは19.1mm。本文の幅は通常のPDFと同じ
- 上端の柱を紙の端から8mmまで下げる（KDPは文字を端から6.4mm以上離すことを求める）

カラーの紙面ですが、KDPのカラー印刷はページ数の上限が白黒より小さいため、白黒印刷での入稿を想定しています（色はグレーで刷られます）。
ページ数がKDPの区切り（700ページなど）をまたいで変わったら、のどの幅を見直してください。

### build:epub
電子書籍（Kindleなど）のEPUBを、正規版で生成します。出力先: `output/techbook-java-primer-vol1.epub`・`-vol2.epub`

```
npm run build:epub
```

KDPの電子書籍にはこのEPUBをそのまま入稿できます。リーダーで文字の大きさを変えると行の長さが変わる形式（リフロー型）なので、紙面とは次の点が違います。

- 紙面のテーマは使わず、`theme/epub-theme.css`だけを当てる。Kindleが対応しないCSS（変数、Q・mmの単位、`::before`の生成内容）は使わない
- 節番号（「5章 - 3」）とコードの行番号は、ビルド時に`scripts/vfm-epub.js`がHTMLに書き込む。脚注は章の末尾に集め、本文の番号から飛べる（Kindleではポップアップで出る）
- 目次は原稿（`table-of-contents.md`）ではなく、Vivliostyleが章と節から作る。リーダーの目次にもこれが使われる
- 表紙は原稿の表紙を描いた画像（高さ2560px）、図はMermaidのSVGを2倍の解像度で描いたPNGにする。どちらもビルドの前に`scripts/epub-assets.js`が`manuscripts/images/epub/`に作る（リポジトリには入れない）。MermaidのSVGは文字をforeignObjectで描いており、Kindleでは文字が出ないため

入稿の前に、AmazonのKindle Previewerで開いて見え方を確かめてください。

### build:press
入稿用に、正規版をトンボと塗り足し（3mm）付きのPDF/X-1aで生成します（Dockerが必要）。出力先: `output/techbook-java-primer-press-vol1.pdf`・`-vol2.pdf`

```
npm run build:press
```

トンボだけを付けたい場合などは、`npm run build -- --crop-marks --bleed 3mm`のように、`--`の後ろにVivliostyleのオプションを渡せます。

### build:all
ALPHA版のPDF、正規版のPDF、KDPの本文PDF、EPUBを、上巻・下巻の順にまとめて生成します（`scripts/build-all.js`）。図の変換は最初の1回だけ行います。1つが失敗しても残りを作り、最後に結果の一覧を出します。入稿用PDF（`build:press`）は含みません。全部で6分ほどかかります。

```
npm run build:all
npm run build:all -- --volume 2   # 下巻だけ
```

### build4web
上巻と下巻を合わせた1冊をHTML形式で生成します（手元での確認用。公開はしていません）。出力先: `dist/`

```
npm run build4web
```

### preview
ローカルプレビューサーバーを起動します。http://localhost:13000 で閲覧可能。上下巻を合わせた1冊を表示し、`BOOK_VOLUME=1 npm run preview`で上巻だけを表示します

```
npm run preview
```

### lint
原稿のテキストをチェックします

```
npm run lint
```

### lint:fix
原稿のテキストエラーを自動修正します

```
npm run lint:fix
```
