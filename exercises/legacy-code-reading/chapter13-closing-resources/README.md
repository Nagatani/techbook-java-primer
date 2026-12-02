# 古いコードを読む：資源を閉じる（第13章のあと）

[LegacyResourceClose.java](LegacyResourceClose.java)は、Java 7でtry-with-resourcesが入る前によく書かれた、`finally`で資源を閉じるコードです。
入力から読んだデータを出力に書きます。
動きを確かめやすいように、`Channel`は読み込みにも、閉じるのにも失敗する作り物にしています。

```bash
java LegacyResourceClose.java
```

## 問い

1. 呼び出し側に届いた例外は「入力を閉じるのに失敗しました」です。本当の原因は何でしたか。本当の原因の例外は、どこへ行きましたか。
2. 「出力を閉じます」が表示されません。出力が閉じられなかったのはなぜですか。
3. `in`と`out`を`null`で初期化し、`finally`で`null`かどうかを確かめています。これは何のためですか。
4. 問い2の誤りを`finally`のままで直すと、コードはどうなりますか。書いてみてください。
5. 資源を閉じる順は、開いた順と同じですか、逆ですか。どちらが望ましいですか。

## 追加課題

`LegacyResourceClose`をtry-with-resourcesで書き換えてください。
`Channel`には`AutoCloseable`を実装します。
書き換えたあとは、本当の原因（読み込みの失敗）が呼び出し側に届き、閉じるときの失敗は、その例外の`getSuppressed()`で取り出せます。

答えの例と書き換えの例は[answers/](answers/)にあります。
