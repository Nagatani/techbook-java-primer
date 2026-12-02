# 第11章 ラムダ式と関数型インターフェイス - 演習課題

書籍『Java入門』第11章「ラムダ式と関数型インターフェイス」の演習課題です。

## 基礎課題（[basic/](basic/)）

- 標準の関数型インターフェイス（Function・Predicate・Consumer・Supplier・BiFunction・UnaryOperator）
- 独自の関数型インターフェイス（@FunctionalInterface、デフォルトメソッドによる組み合わせ）
- メソッド参照と関数の合成（静的メソッド・任意のインスタンスのメソッド・コンストラクターの参照、andThen・and・negate）
- このフォルダーのJavaファイルは、`TODO`を埋めて完成させる雛形です

## 発展課題（[advanced/](advanced/)）

- レジの割引ルール（独自の関数型インターフェイス、デフォルトメソッドによる組み合わせ、静的メソッド参照と特定のインスタンスのメソッド参照）
- 成績一覧の並べ替え（Comparator.comparing・thenComparing・reversed、関数を入れたMap）
- このフォルダーのJavaファイルは解答例です（課題ごとのサブフォルダー）

## チャレンジ課題（[challenge/](challenge/)）

- ToDoリスト（条件を返す高階関数、Predicateのand・or・negate、FunctionのandThen、Comparator、replaceAll・removeIf）
- このフォルダーのJavaファイルは解答例です

## 解答例（[solutions/](solutions/)）

- 基礎課題の課題1〜3の解答例と、そのテスト
- 第11章までに学んだ機能で書き、メソッド参照や後の章の機能を使った書き方をコメントで添えている

## この課題での生成AIの使い方

- 基礎課題はコードを生成させずに手で書き、発展課題は書いたあとのレビューにだけ使い、チャレンジ課題は生成してもよいがやりとりと採否の理由を残す（[演習全体のREADME](../README.md#生成aiの使い方)）
- 生成されたコードを読むときは、匿名クラスのままでラムダ式にできる箇所や、ラムダ式の外の変数を書き換える処理がないかを確かめる
