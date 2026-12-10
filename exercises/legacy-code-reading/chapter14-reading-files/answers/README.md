# 答えの例：ファイルの読み書き

書き換えの例は[ModernFileRead.java](ModernFileRead.java)です。

1. 文字コード
    - 文字コードを指定しないと、既定の文字コードが使われる。Java 17までは、既定の文字コードがOSと言語の設定で決まり、日本語のWindowsではShift_JIS（`MS932`）だった
    - Java 18から、既定の文字コードはどのOSでもUTF-8になった（JEP 400）
    - 同じプログラムで書いて読むなら文字化けしない。ほかのプログラムが作ったファイルを読むときや、古いJavaで書いたファイルを新しいJavaで読むときに文字化けする。文字コードは、つねに明示する（`FileReader`にも、Java 11から文字コードを渡すコンストラクターがある）
2. `delete()`の戻り値
    - 消せなかったときは`false`を返すだけで、例外は投げない。戻り値を見ないと、消せなかったことにも気づかない（このコードの1つ目の`file.delete()`は戻り値を捨てている）
    - ファイルがないのか、権限がないのか、ほかのプログラムが開いているのか、理由はわからない。`Files.delete`は、理由ごとに`NoSuchFileException`などの例外を投げる
3. `try`と`finally`
    - 書き込みは`Files.writeString`、読み込みは`Files.readAllLines`の1行ずつになる。開いて閉じる処理はメソッドの中で済むので、`finally`は要らない
    - 1行ずつ処理したいときは、`Files.newBufferedReader`をtry-with-resourcesで開く
4. すべての行の読み方
    - 小さなファイルなら`Files.readAllLines`で`List<String>`として受け取る。大きなファイルを1行ずつ流して処理するなら`Files.lines`（try-with-resourcesで閉じる）
5. パスと操作
    - `Path`はパスを表すだけで、ファイルの操作は`Files`クラスの静的メソッドにまとめている
    - 古いコードとの境目では、`file.toPath()`と`path.toFile()`で互いに変換できる

## 書き換えで気をつけること

- `new File(dir, "name")`は`dir.resolve("name")`、同じフォルダーの別のファイルは`resolveSibling`に当たる
- `File.createTempFile`は`Files.createTempFile`に当たる
