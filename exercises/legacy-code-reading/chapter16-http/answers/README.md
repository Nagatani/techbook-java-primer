# 答えの例：HTTP通信

書き換えの例は[ModernHttpFetch.java](ModernHttpFetch.java)です（第16章の基礎課題2の解答例と同じ内容）。

1. タイムアウト
    - `connectTimeout(...)`は`setConnectTimeout(TIMEOUT_MS)`に、`timeout(...)`は`setReadTimeout(TIMEOUT_MS)`に当たる
    - ただし意味は少し違う。`setReadTimeout`は「1回の読み取りで待つ上限」で、データが少しずつ届き続ければ全体ではそれより長くかかる。`HttpRequest`の`timeout`は「応答が届くまでの上限」
    - 古いコードは、単位がミリ秒の`int`で書く。`Duration`を使う新しいAPIと比べると、単位を取り違えやすい
2. 404のときの`getInputStream()`
    - `IOException`（404のときは`FileNotFoundException`）がスローされる。エラーのときの本文は`getErrorStream()`で読む
    - `HttpClient`の`send`は、どのステータスでもレスポンスを返し、例外にはならない。ステータスを確かめ忘れたときの壊れ方が、2つのAPIで逆になる
3. 本文の読み方
    - `InputStream`に`InputStreamReader`（バイトを文字に変える）と`BufferedReader`（行ごとに読む）を重ねている。第14章で学んだストリームを重ねる書き方
    - 自分のコードでは、`HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8)`がバイトを文字列に変える仕事を引き受け、`lines()`で行に分けている
4. `disconnect()`
    - この接続を使い終わったことを伝え、裏の接続を閉じてよいと知らせるため。呼び忘れても動くが、接続が残ることがある
    - `HttpClient`では、接続の管理を`HttpClient`が引き受ける。`ofString`で本文を最後まで読むと、接続は`HttpClient`のなかで使い回されるか閉じられるので、自分で閉じる処理は要らない
5. 書き換えの進め方（一例）
    - まず、手元のサーバーで200と404を試す`main`を動かし、いまの表示を書き留める（第26章の「いまの振る舞いを書き留めるテスト」と同じ考え方）
    - `fetch`メソッドの中身だけを`HttpClient`に書き換え、同じ表示になることを確かめる。メソッドの名前と引数は変えないので、呼び出し側は変わらない
    - 最後に、使わなくなった`import`と`disconnect()`の`finally`を消す

古いコードは、書かれた当時の事情（そのころの標準APIや、Javaの版）を思い浮かべて読むと、なぜそう書いたのかがわかります。
読んで意味がわかってから書き換えると、残すべき振る舞い（ここでは、200以外では本文を表示しないこと）を落とさずに済みます。
