# 古いコードを読む：HTTP通信（第16章のあと）

[LegacyHttpFetch.java](LegacyHttpFetch.java)は、Java 11で`HttpClient`が入る前から使われている`HttpURLConnection`で、第16章の基礎課題2と同じことをするコードです（第16章の節「HttpURLConnectionの使用」）。
引数を省くと手元で小さなHTTPサーバーを立て、200を返すページと404を返すページに順にアクセスします。
基礎課題2を書き終えてから、自分のコードと見比べながら読んでください。

```bash
java LegacyHttpFetch.java
```

## 問い

1. 自分のコードの`connectTimeout(...)`と`timeout(...)`は、このコードのどの行に当たりますか。
2. このコードは、404のときに`getInputStream()`を呼ばずに戻っています。呼ぶと何が起きますか。`HttpClient`の`send`との違いを1文で書いてください。
3. このコードは文字列の本文を、どのクラスを重ねて読んでいますか。自分のコードでは、どこがその仕事を引き受けていますか。
4. `finally`の`disconnect()`は何のためにありますか。自分のコードに同じ処理が要らないのはなぜですか。
5. このコードを`HttpClient`に書き換えるとしたら、どの順で、何を確かめながら進めますか（第26章の「初版から改善版へ移す」も参考にしてください）。

## 追加課題

基礎課題2をまだ書いていなければ、`LegacyHttpFetch`を`HttpClient`で書き換えてください。
表示は書き換える前と同じになります。

答えの例と書き換えの例は[answers/](answers/)にあります。
