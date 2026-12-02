# 古いコードを読む：スレッドの待ち合わせ（第15章のあと）

[LegacyMailbox.java](LegacyMailbox.java)は、Java 5で`java.util.concurrent`が入る前によく書かれた、`Thread`を直接作り、`synchronized`・`wait`・`notifyAll`で値を受け渡すコードです。
1つのスレッドが1から5を箱に入れ、もう1つのスレッドが取り出して合計します。

```bash
java LegacyMailbox.java
```

## 問い

1. `put`と`take`では、`wait()`を`if`ではなく`while`の中で呼んでいます。`if`にすると、何が起こりえますか。
2. `notify()`ではなく`notifyAll()`を呼んでいます。値を入れるスレッドと取り出すスレッドが、それぞれ2つ以上あるとき、`notify()`では何が起こりえますか。
3. `InterruptedException`を受け取る`catch`が空になっています。何が問題で、どう書くべきですか。
4. 合計を`int sum`ではなく、要素が1つの配列`int[] sum`に入れています。なぜこう書いたのですか。`main`のスレッドが`sum[0]`を読んで正しい値が見えるのは、どの処理のおかげですか。
5. スレッドを`new Thread(...)`で作るたびに、OSのスレッドが1つ作られます。仕事が数千個あるとき、この書き方は何が問題ですか。

## 追加課題

`LegacyMailbox`を、`ExecutorService`・`BlockingQueue`・`Future`を使う書き方に書き換えてください。
待ち合わせは`ArrayBlockingQueue`（大きさ1）の`put`と`take`に任せ、合計は`Future`で受け取ります。
表示は書き換える前と同じ「受け取った値の合計: 15」になります。

答えの例と書き換えの例は[answers/](answers/)にあります。
