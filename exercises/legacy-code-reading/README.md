# 古いコードを読む

仕事で出会うコードは、自分で新しく書くコードより、何年も前に書かれたコードのほうがずっと多くあります。
本書は新しく書くときの書き方を教えますが、ここでは、本書の書き方が広まる前に書かれた古いコードを読む練習をします。
この教材はGitHubにだけ置いていて、本には載せていません。

## 進め方

題材ごとのフォルダーに、古い書き方のプログラム（`Legacy〜.java`）と、問いを書いた`README.md`があります。
対応する章を読み終え、その章の基礎課題を済ませてから取り組んでください。

1. `Legacy〜.java`を読み、実行する前に、表示される結果を予想する
2. 実行して、予想と比べる（`java Legacy〜.java`で、コンパイルせずに実行できる）
3. `README.md`の問いに答える
4. 追加課題として、本書の書き方に書き換える。残すべき振る舞いを決めてから書き換える
5. `answers/`の答えの例と書き換えの例を見て、自分の答えと比べる

古いコードには、わざと誤りを残しています。
誤りを見つけることも練習の一部なので、`Legacy〜.java`の書き方を自分のコードに写さないでください。

## 題材の一覧

| フォルダー | 読み終えておく章 | 古い書き方 | 本書の書き方 |
|---|---|---|---|
| [chapter06-date-and-time](chapter06-date-and-time/) | 第6章 | `java.util.Date`・`Calendar`・`SimpleDateFormat` | `java.time`の`LocalDate`・`DateTimeFormatter` |
| [chapter09-old-collections](chapter09-old-collections/) | 第9・10章 | `Vector`・`Hashtable`・`Enumeration`、型引数のないコレクション | `List`・`Map`とジェネリクス |
| [chapter13-closing-resources](chapter13-closing-resources/) | 第13章 | `finally`で`close()`を呼ぶ | try-with-resources |
| [chapter14-reading-files](chapter14-reading-files/) | 第14章 | `File`・`FileReader`・`FileWriter` | `Path`・`Files` |
| [chapter15-wait-and-notify](chapter15-wait-and-notify/) | 第15章 | `Thread`を直接作り、`wait`・`notifyAll`で待つ | `ExecutorService`・`BlockingQueue`・`Future` |
| [chapter16-http](chapter16-http/) | 第16章 | `HttpURLConnection` | `HttpClient` |

## 古いコードを読むときの心がまえ

- 書かれた当時の事情を思い浮かべる
    + そのころのJavaの版で使えた標準APIは何か、と考えると、なぜそう書いたのかがわかる
- 読んで意味がわかってから書き換える
    + 誤りに見える書き方が、別の場所が頼っている振る舞いを支えていることがある
- 書き換える前に、いまの振る舞いを書き留める
    + 第26章の「いまの振る舞いを書き留めるテスト」と同じ考え方。書き換えたあとで比べられる
- 構造を変える作業と振る舞いを変える作業を分ける
    + 誤りを直すのは、書き換えが終わってからの別の作業にする
