# 第16章 ネットワークプログラミング - 解答例

本ディレクトリには、第16章の課題に対する解答例が含まれています。

## 基礎レベル課題の解答

### 1. TCPクライアント・サーバー（基礎課題1）
- **SimpleServer.java**: 受け取った行を大文字にして返すTCPサーバー（ポート8080）。`bye`を受け取ると、その接続を閉じて次の接続を待つ
- **SimpleClient.java**: 3つの文字列を送り、返事を表示するクライアント

**実行方法：**
```bash
# コンパイル（このフォルダーで実行。クラスはパッケージchapter16.solutionsにある）
javac -d out *.java

# サーバーを起動（別ターミナル）
java -cp out chapter16.solutions.SimpleServer [ポート番号]

# クライアントを起動
java -cp out chapter16.solutions.SimpleClient [ホスト名] [ポート番号]
```

**実行例（クライアント）：**
```
送信: hello -> 返事: HELLO
送信: java network -> 返事: JAVA NETWORK
送信: bye -> 返事: BYE
```

**実装のポイント：**
- `PrintWriter`の2つ目の引数に`true`を渡し、`println`のたびに送り出す（渡さないと、相手に届かないまま待ち続けることがある）
- 1つの接続で起きた`IOException`ではサーバー全体を止めず、次の接続を待つ
- サーバーが起動していないときの`ConnectException`は、原因がわかるメッセージにして表示する

### 2. HTTP通信（基礎課題2）
- **HttpClientExample.java**: `HttpClient`でGETリクエストを送り、ステータスが200のときだけ本文を表示する。接続のタイムアウト（`connectTimeout`）と応答を待つ時間の上限（`HttpRequest`の`timeout`）をどちらも5秒にする
- 引数を省くと、`com.sun.net.httpserver.HttpServer`（JDKに含まれる簡単なHTTPサーバー）を手元で立て、200を返すページと404を返すページに順にアクセスする。ネットワークにつながっていなくても試せる
- **SimpleHttpClient.java**（参考）: ライブラリを使わず、ソケットでHTTPのリクエストを直接書く例。HTTPの中身を知る参考になる

**実行方法：**
```bash
javac -d out *.java
java -cp out chapter16.solutions.HttpClientExample                      # 手元のサーバーで試す
java -cp out chapter16.solutions.HttpClientExample https://example.com/  # 指定したURLから取得する
```

**実行例（引数を省いた場合）：**
```
GET http://localhost:(ポート)/hello
ステータス: 200
本文: こんにちは、HTTP！
本文: 2行目の本文です

GET http://localhost:(ポート)/missing
ステータス: 404
200ではないので、本文は表示しません
```

ポート番号は実行のたびに変わるので、表示では「(ポート)」に置き換えています。

**実装のポイント：**
- `HttpClient`は作るのに手間がかかり、使い回せるので、1つだけ作って持つ
- `HttpClient`は404や500のレスポンスでも例外をスローしない。`statusCode()`を確かめてから本文を使う
- 応答を待つ時間の上限は`HttpRequest`ごとに決める。指定しないと、相手が応答するまでいつまでも待つ。上限を超えると`HttpTimeoutException`（`IOException`の子クラス）になる
- `send`は待っている間に割り込まれると`InterruptedException`をスローする。ここでは`main`まで伝えている

### 古いコードを読む（基礎課題2の補足）

`basic/reading/LegacyHttpFetch.java`を読む問いの、答えの例です。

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

### 3. UDPソケット通信（基礎課題3）
- **UdpServer.java**: 受け取った文字列を大文字にして返すUDPサーバー。`bye`を受け取ると終わる
- **UdpClient.java**: 3つの文字列を送り、返事を待つクライアント。2秒待っても返事がなければその旨を表示する

**実行方法：**
```bash
javac -d out *.java

# サーバーを起動（別ターミナル）
java -cp out chapter16.solutions.UdpServer [ポート番号]

# クライアントを起動
java -cp out chapter16.solutions.UdpClient [ホスト名] [ポート番号]
```

**実装のポイント：**
- `DatagramPacket`の`getLength()`で、受け取った長さだけを文字列にする
- 返事は、受け取ったパケットの`getAddress()`と`getPort()`へ送る
- UDPは届いたかどうかを知らせないので、`setSoTimeout`で待つ時間の上限を決める

### 4. マルチスレッドサーバー（基礎課題4）
- **EchoServer.java**: 接続ごとの処理をスレッドプール（ExecutorService）に任せるTCPエコーサーバー。シャットダウンフックで終わる
- **EchoClient.java**: 入力した行を送り、返事を表示するクライアント。複数起動して、同時に処理されることを確かめる
**実行方法：**
```bash
javac -d out *.java
java -cp out chapter16.solutions.EchoServer [ポート番号]          # 別ターミナル
java -cp out chapter16.solutions.EchoClient [ホスト名] [ポート番号]  # 複数のターミナルで起動する
```

## 応用レベル課題の解答

### 1. マルチクライアント対応チャットサーバー（発展課題1）
- **ChatServer.java**: 高機能チャットサーバー
- **ChatClient.java**: 対応するチャットクライアント

**機能：**
- ユーザー認証とセッション管理
- 複数のチャットルーム
- プライベートメッセージ
- メッセージ履歴
- コマンドシステム（/help, /list, /join, /pm など）

**実行方法：**
```bash
javac -d out *.java

# サーバーを起動
java -cp out chapter16.solutions.ChatServer [ポート番号]

# クライアントを起動（複数起動可能）
java -cp out chapter16.solutions.ChatClient [ホスト名] [ポート番号]
```

**実装の特徴：**
- ConcurrentHashMapによるスレッドセーフなデータ管理
- ExecutorServiceによる効率的な接続管理
- プロトコル設計（コマンドとメッセージの区別）
- ルームごとのメッセージ配信

## 学習のポイント

### 1. ソケットプログラミングの基礎
- ServerSocketとSocketの使い分け
- ブロッキングI/Oとタイムアウト設定
- 双方向通信の実装パターン

### 2. マルチスレッド処理
- スレッドプールの適切なサイジング
- 共有リソースへの安全なアクセス
- スレッドの適切な終了処理

### 3. プロトコル設計
- テキストベースプロトコルの利点と欠点
- コマンドとデータの区別
- エラーメッセージの設計

### 4. エラーハンドリング
- ネットワーク固有の例外処理
- 接続の異常終了への対処
- リソースリークの防止

## 発展的な学習

これらの解答例を基に、以下のような拡張を試みることができます：

1. **セキュリティの追加**
   - SSL/TLSによる暗号化通信
   - より堅牢な認証メカニズム

2. **パフォーマンスの向上**
   - NIOを使用した非同期I/O
   - より効率的なメッセージ配信

3. **機能の拡張**
   - ファイル転送機能
   - 音声/ビデオチャット
   - 永続的なメッセージストレージ

4. **プロトコルの改良**
   - バイナリプロトコルへの移行
   - 圧縮の実装
   - より効率的なシリアライゼーション

## 注意事項

- これらのコードは教育目的のサンプルです
- プロダクション環境では、より堅牢なエラー処理とセキュリティ対策が必要です
- ネットワークプログラミングでは、常にリソースの適切な管理を心がけてください