# 古いコードを読む：古いコレクション（第9・10章のあと）

[LegacyGradeBook.java](LegacyGradeBook.java)は、Java 5でジェネリクスが入る前によく書かれた、`Vector`と`Hashtable`で成績を集計するコードです。
3人の点数を合計しています。

```bash
java LegacyGradeBook.java
```

## 問い

1. 合計が235ではなく145になります。原因の行はどこですか。また、この行がコンパイルエラーにならないのはなぜですか。
2. `(String) e.nextElement()`のキャストと、`score instanceof Integer`の確認は、何のために書かれていますか。ジェネリクスを使うと、どちらが要らなくなりますか。
3. `Enumeration`で要素を順に取り出しています。本書では、同じことをどう書きますか。
4. `Vector`と`Hashtable`のメソッドは、すべて`synchronized`です。1つのスレッドからしか使わないプログラムでは、これは何を意味しますか。
5. `Hashtable`に値として`null`を入れると`NullPointerException`になります。`HashMap`ではどうなりますか。

## 追加課題

`LegacyGradeBook`を、`List<String>`と`Map<String, Integer>`を使う書き方に書き換えてください。
書き換えると問い1の行がコンパイルエラーになるので、そこで誤りを直します。
直したあとの合計は235になります。

答えの例と書き換えの例は[answers/](answers/)にあります。
