# techbook-java-primer

書籍『大学2年生のための実践的プログラミング入門 オブジェクト指向言語 Java』（Hidehiro Nagatani 著）のサンプルコード・演習課題・付録の資料を公開するリポジトリです。

本は次の2冊に分かれています。章の番号は2冊を通して付けています。

- 上巻「言語とオブジェクト指向編」（第1〜13章、付録A〜P）
- 下巻「アプリケーション開発編」（第14〜26章、付録P〜W）

書籍の紹介、章ごとの資料への案内、正誤表は、サポートサイトにあります。

- サポートサイト: https://nagatani.github.io/techbook-java-primer/
- 学習サポート（つまずいていることから、教科書の読むべき節と質問文の例を探す）: https://nagatani.github.io/techbook-java-primer/study.html

## このリポジトリにあるもの

| ディレクトリ | 中身 |
|---|---|
| [`sample-code/`](sample-code/) | 本文の「サンプルコードX-Y」の全文（`chapterXX/XX-YY/`）。本文には一部だけを載せていることがあり、キャプションに掲載した行の範囲を示しています |
| [`exercises/`](exercises/) | 章ごとの演習課題（`chapterXX/`）。基礎課題・発展課題・チャレンジ課題と解答例。生成AIの使い方は[`exercises/README.md`](exercises/README.md)にあります |
| [`appendix/`](appendix/) | 付録の資料。本の付録のページから案内している解説・コード・観察用のプログラム、よくあるエラーと対処法（付録P、`appendix/common-errors/`） |
| [`site/`](site/) | サポートサイトのHTMLとCSS |

## 動かすのに必要なもの

- JDK 25（コードはJava 25でコンパイル・実行できることを確かめている）
- MavenまたはGradle（9以降）。外部ライブラリを使うサンプルと演習のビルドに使う（手順はそれぞれの`README.md`）

番号付きのサンプルは、ディレクトリごとに単独でコンパイルできます。

```
cd sample-code/chapter05/05-03
javac -d out *.java
java -cp out Main
```

## 誤りの報告・質問

GitHubのIssueで受け付けています。種類（本文の誤り・コードの不具合・質問と要望）ごとのテンプレートを用意しています。報告の前に、[正誤表](https://nagatani.github.io/techbook-java-primer/errata.html)に載っていないか確かめてください。書き方は、サポートサイトの[問い合わせのページ](https://nagatani.github.io/techbook-java-primer/support.html)にあります。

このリポジトリは、著者の作業用のリポジトリから公開する部分だけを写したものです。プルリクエストはそのままマージせず、内容を著者の側で取り込んでから反映します。

## ライセンス

- サンプルコードと、付録・演習のソースコード（`.java`などのプログラム）とビルドの設定ファイルは、MITライセンス（[`LICENSE-CODE`](LICENSE-CODE)）。授業や自分のプログラムに自由に使える
- 付録・演習の説明文（`README.md`などの文書）と、サポートサイトの文章は、著作権法で保護されている（[`LICENSE`](LICENSE)）

書籍の本文は、このリポジトリには含めていません。
