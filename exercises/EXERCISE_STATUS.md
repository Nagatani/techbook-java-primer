# 章末課題の整備状況

各章の演習ディレクトリにあるJavaファイルの数です（2026-12-04時点）。発展課題（advanced）とチャレンジ課題（challenge）のJavaファイルは解答例です。ディレクトリ名の番号は書籍の章番号と一致しています。

| 章 | ディレクトリ | basic | advanced | challenge | solutions |
|---|---|---|---|---|---|
| 第1章 Java入門と開発環境構築 | [chapter01/](chapter01/) | 4 | 2 | 2 | 8 |
| 第2章 Java基本文法 | [chapter02/](chapter02/) | 7 | 3 | 1 | 7 |
| 第3章 オブジェクト指向の考え方 | [chapter03/](chapter03/) | 14 | 2 | 1 | 14 |
| 第4章 カプセル化とクラス設計 | [chapter04/](chapter04/) | 8 | 9 | 5 | 8 |
| 第5章 継承とポリモーフィズム | [chapter05/](chapter05/) | 4 | 24 | 6 | 16 |
| 第6章 不変性とfinalキーワード | [chapter06/](chapter06/) | 2 | 7 | 3 | 8 |
| 第7章 抽象クラスとインターフェイス | [chapter07/](chapter07/) | 8 | 11 | 8 | 22 |
| 第8章 Javaの特殊なクラス形式 | [chapter08/](chapter08/) | 7 | 11 | 13 | 15 |
| 第9章 コレクションフレームワーク | [chapter09/](chapter09/) | 7 | 6 | 2 | 10 |
| 第10章 ジェネリクス | [chapter10/](chapter10/) | 6 | 5 | 7 | 8 |
| 第11章 ラムダ式と関数型インターフェイス | [chapter11/](chapter11/) | 4 | 10 | 5 | 6 |
| 第12章 Stream APIと高度なコレクション操作 | [chapter12/](chapter12/) | 5 | 7 | 5 | 7 |
| 第13章 例外処理 | [chapter13/](chapter13/) | 0 | 9 | 11 | 14 |
| 第14章 ファイルI/O | [chapter14/](chapter14/) | 0 | 5 | 4 | 4 |
| 第15章 マルチスレッドプログラミング | [chapter15/](chapter15/) | 0 | 6 | 5 | 4 |
| 第16章 ネットワークプログラミング | [chapter16/](chapter16/) | 0 | 8 | 3 | 10 |
| 第17章 GUIプログラミングの基礎 | [chapter17/](chapter17/) | 7 | 7 | 5 | 0 |
| 第18章 基本的なイベント処理 | [chapter18/](chapter18/) | 7 | 5 | 5 | 0 |
| 第19章 高度なイベント処理パターン | [chapter19/](chapter19/) | 14 | 6 | 4 | 0 |
| 第20章 JTable・JList・JTree | [chapter20/](chapter20/) | 4 | 8 | 11 | 4 |
| 第21章 ユニットテストと品質保証 | [chapter21/](chapter21/) | 2 | 5 | 13 | 7 |
| 第22章 ドキュメントと外部ライブラリ | [chapter22/](chapter22/) | 2 | 9 | 16 | 10 |
| 第23章 ビルドとデプロイ | [chapter23/](chapter23/) | 0 | 2 | 4 | 3 |
| 第24章 データベースプログラミング | [chapter24/](chapter24/) | 0 | 7 | 7 | 6 |
| 第25章 統合プロジェクトの設計 | [chapter25/](chapter25/) | 0 | 0 | 0 | 18 |
| 第26章 統合プロジェクトの技術選定と実装 | [chapter26/](chapter26/) | 0 | 0 | 0 | 18 |

章の演習のほかに、次の教材があります。

| 教材 | ディレクトリ | Javaファイル | 内容 |
|---|---|---|---|
| 総合課題 | [comprehensive/](comprehensive/) | 0 | 複数の章の内容を使う3つの課題（READMEだけ） |
| 古いコードを読む教材 | [legacy-code-reading/](legacy-code-reading/) | 12 | 第6・9・13〜16章に対応する6つの教材。古いコード（`Legacy〜.java`）と、書き換えの例（`answers/`）が1つずつ |

## 注意事項

- 第17章・第19章の演習は2026-11-13に用意した。第18章と同じく、`basic/`などのJavaファイルは課題ごとのフォルダーに置いた解答例。第19章の`examples/`には、第18・19章の内容をまとめて使う大きめの例が7つある（表の数には含めない）
- 第8章は`records/`と`enums/`、第22章は`documentation/`と`api-design/`に分かれている
- 第21章の基本課題1（`SimpleCalculator`のテスト）と、第22章の`documentation/challenge/`（JSONパーサーのライブラリ「SimpleJSON」）の解答例は、課題がJUnitのテストを求めるので、JUnitのテストで書いた（2026-11-13、Issue #025）。SimpleJSONはMavenとGradleのプロジェクトで、DockerのJava 25で`mvn verify javadoc:javadoc`と`gradle build javadoc`が通ることを確かめた
- コードのコンパイルとテストは、リポジトリのルートで`npm run check:public-code -- exercises`を実行して確かめる（2026-12-04時点で133まとまりすべてコンパイルでき、テスト269件が通る。JUnitのテストは、JUnitを学ぶ第21章と第22章だけにある）
- 第24章（データベースプログラミング）の演習は、2026-11-16に旧付録の「データベースプログラミング」から`exercises/chapter24/`へ移した。メモリ上のH2で動く。`basic/`にはJavaファイルがなく、基礎課題の解答例は`solutions/`、発展課題とチャレンジ課題のJavaファイルは解答例
- 第25・26章（統合プロジェクト）は、`basic/`・`advanced/`・`challenge/`にREADMEだけを置き、解答例をまとめて`solutions/`に置く。`solutions/`には、基礎課題の設計の文書（第25章`library-design.md`、第26章`json-library-comparison.md`）と、基礎課題・発展課題のコード（第25章`grade-history/`・`repository-interface/`、第26章`grade-csv/`・`h2-repository/`）がある。チャレンジ課題はコードの解答例を作らず、方針（`challenge-guide.md`）だけを置く
- GUIアプリケーション（第17〜20章）は手動での動作確認が必要
- JUnitを使用するファイルは、クラスパスの設定が必要（`check:public-code`は自動で用意する）
- 第1〜20章と第23〜26章の解答例はJUnitを使わない。動作は、READMEの実行例と同じ出力をするデモの`main`か、期待値と比べてOK・NGを表示する動作確認のプログラム（第9〜12・24章の`SolutionCheck.java`、第17・19・25・26章の`〜Check.java`）で確かめる（2026-11-13）
- 第8章の`enums/basic/`と第13〜16・23章の`basic/`にはJavaファイルがなく、READMEが作成するファイルを示す。課題ごとの解答例は`solutions/`にあり、READMEの実行例はその解答例の出力（第13〜16章は2026-11-13に、近い内容の例から課題そのものの解答例に置き換えた）
- 第18章の`basic/`のJavaファイルは解答例（課題ごとのフォルダー）。第1〜7・9〜12・20〜22章と第8章の`records/basic/`のJavaファイルは`TODO`を埋める雛形。第1〜12章の`solutions/`は、その雛形を完成させた形の解答例（2026-11-13、Issue #021・#022）
- 基礎課題のREADMEの実行例は、雛形を完成させたものか解答例を実際に動かした出力（2026-11-13にIssue #020として見直した）
