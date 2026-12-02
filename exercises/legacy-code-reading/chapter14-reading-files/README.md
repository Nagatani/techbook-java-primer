# 古いコードを読む：ファイルの読み書き（第14章のあと）

[LegacyFileRead.java](LegacyFileRead.java)は、Java 7で`java.nio.file`が入る前によく書かれた、`File`・`FileWriter`・`FileReader`でファイルを扱うコードです。
一時ファイルに3人の点数を書き、読み直して合計し、ファイルを消しています。

```bash
java LegacyFileRead.java
```

## 問い

1. `FileWriter`と`FileReader`には、文字コードを指定していません。このとき使われる文字コードは、Java 17とJava 18以降で違います。どう違い、どんなときに文字化けしますか。
2. `file.delete()`は、消せなかったときに何を返しますか。最後の行の表示は、なぜ消せなかったのかを教えてくれますか。
3. 書き込みと読み込みのそれぞれで、`try`と`finally`を書いています。本書の書き方では、この部分はどれだけ短くなりますか。
4. 読み込みでは、1行ずつ`readLine()`を呼んで`null`が返るまで繰り返しています。本書では、ファイルのすべての行をどう読みますか。
5. `File`は、パスの名前を持つだけのクラスなのに、`delete()`や`list()`のような操作のメソッドも持っています。`java.nio.file`では、パスと操作をどう分けていますか。

## 追加課題

`LegacyFileRead`を`Path`と`Files`で書き換えてください。
文字コードは`StandardCharsets.UTF_8`と明示します。
ないファイルを消そうとしたときは、`Files.delete`が投げる例外で、消せなかったことと理由を表示します。

答えの例と書き換えの例は[answers/](answers/)にあります。
