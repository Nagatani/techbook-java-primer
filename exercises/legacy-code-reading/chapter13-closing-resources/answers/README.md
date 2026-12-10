# 答えの例：資源を閉じる

書き換えの例は[ModernResourceClose.java](ModernResourceClose.java)です。

1. 本当の原因
    - 本当の原因は`in.read()`の「入力の読み込みに失敗しました」
    - `finally`のなかの`in.close()`が例外を投げると、`try`で起きていた例外は捨てられ、`finally`の例外だけが呼び出し側に届く。調べる人は、閉じるときの失敗を手がかりに、見当違いの場所を探すことになる
2. 出力が閉じられなかった理由
    - `in.close()`が例外を投げたので、そのあとの`out.close()`まで進まなかった。ファイルや接続なら、開いたまま残る
3. `null`の初期化と確認
    - `new Channel("入力")`が失敗したときは、`in`に何も入らないまま`finally`に進む。`null`を確かめずに`close()`を呼ぶと、`NullPointerException`が本当の原因を隠してしまう
4. `finally`のままで直したコード
    - `close()`ごとに`try`を重ねる。読みにくく、本当の原因が捨てられる問題も残る

    ```java
    } finally {
        try {
            if (out != null) {
                out.close();
            }
        } finally {
            if (in != null) {
                in.close();
            }
        }
    }
    ```

5. 閉じる順
    - 古いコードは開いた順（入力→出力）に閉じている。出力が入力に頼って作られることがあるので、開いた順と逆に閉じるのが望ましい
    - try-with-resourcesは、宣言した順と逆に、必ずすべての資源を閉じる

## 書き換えで気をつけること

- try-with-resourcesで閉じるときの例外は、本当の原因の例外に「抑制された例外」として付く（`getSuppressed()`）。捨てられない
- 資源のクラスを自分で書き換えられないときは、`try`の外で作った変数を`try (in; out)`のように並べることもできる（Java 9から。実質的にfinalな変数に限る）
