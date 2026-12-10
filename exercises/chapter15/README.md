# 第15章 マルチスレッドプログラミング - 演習課題

書籍『Java入門』第15章「マルチスレッドプログラミング」の演習課題です。

## 基礎課題（[basic/](basic/)）

- スレッドを作って待つ（Threadの継承、Runnable、start・join）
- データ競合と同期（synchronized、AtomicInteger、volatile）
- スレッドプールと非同期の処理（ExecutorService・Callable・Future、ConcurrentHashMap、CompletableFuture）
- 生産者と消費者（BlockingQueue、Semaphore）

## 発展課題（[advanced/](advanced/)）

- 映画館の座席予約（synchronizedによる競合状態の防止、AtomicInteger、ExecutorService）
- 店舗の売上の並行集計（Callable・Future、ConcurrentHashMapのmerge、CompletableFutureのexceptionally・allOf）
- このフォルダーのJavaファイルは解答例です

## チャレンジ課題（[challenge/](challenge/)）

- 学食の注文処理（BlockingQueueによるプロデューサー・コンシューマー、Semaphore、ポイズンピルによる終了、CompletableFuture）
- このフォルダーのJavaファイルは解答例です

## 解答例（[solutions/](solutions/)）

- 基礎課題の課題1〜4の解答例（実行例はこの解答例の出力）

## 追加の教材：古いコードを読む

本書の書き方が広まる前に書かれた、`Thread`を直接作り`wait`・`notifyAll`で待つ書き方を使うコードを読み、問いに答えて、本書の書き方に書き換える教材です。
本には載せていない、GitHubだけの教材です。
この章の基礎課題を済ませてから取り組んでください（[古いコードを読む：スレッドの待ち合わせ](../legacy-code-reading/chapter15-wait-and-notify/)）。

## この課題での生成AIの使い方

- 基礎課題はコードを生成させずに手で書き、発展課題は書いたあとのレビューにだけ使い、チャレンジ課題は生成してもよいがやりとりと採否の理由を残す（[演習全体のREADME](../README.md#生成aiの使い方)）
- 生成されたコードを読むときは、複数のスレッドが触る変数を同期なしに書き換えていないか、`wait`・`notifyAll`を直接使っていないか、スレッドを直接大量に作っていないかを確かめる
