# 第12章 Stream APIと高度なコレクション操作 - 演習課題

書籍『Java入門』第12章「Stream APIと高度なコレクション操作」の演習課題です。

## 基礎課題（[basic/](basic/)）

- 学生データの分析（filter・map・sorted・limit、groupingBy、平均）
- 商品の売上の分析（groupingByとsummingDouble、範囲での絞り込み）
- 数のリストのパイプライン（partitioningBy・reduce・flatMap・anyMatch・findFirst）
- このフォルダーのJavaファイルは、`TODO`を埋めて完成させる雛形です

## 発展課題（[advanced/](advanced/)）

- 図書館の貸出記録の集計（groupingBy・counting・mapping・collectingAndThen・partitioningBy、集計結果の並べ替え）
- 会員情報の検索（Optionalのmap・flatMap・filter・orElse・ifPresentOrElse、Optional::stream）
- このフォルダーのJavaファイルは解答例です（課題ごとのサブフォルダー）

## チャレンジ課題（[challenge/](challenge/)）

- 成績の集計レポート（flatMapによるデータの変換、Collectorsの組み合わせ、anyMatch・allMatch、Optional、並列ストリーム）
- このフォルダーのJavaファイルは解答例です

## 解答例（[solutions/](solutions/)）

- 基礎課題の課題1〜3の解答例と、そのテスト

## この課題での生成AIの使い方

- 基礎課題はコードを生成させずに手で書き、発展課題は書いたあとのレビューにだけ使い、チャレンジ課題は生成してもよいがやりとりと採否の理由を残す（[演習全体のREADME](../README.md#生成aiの使い方)）
- 生成されたコードを読むときは、`forEach`で外のリストに要素を足していないか、`Optional`を`get()`で中身を確かめずに取り出していないか、結果を本書の`toList()`で受けているかを確かめる
