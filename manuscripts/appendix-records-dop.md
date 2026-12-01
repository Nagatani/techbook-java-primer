# <b>付録J</b> <span>レコードとデータ指向プログラミング</span> <small>レコード・sealed・パターンマッチングのしくみ</small>

## 付録Jについて

第8章で学んだレコード・sealed・パターンマッチングが、どのようなクラスとバイトコードになり、どのような規則で動くのかを、実際に観察しながら学ぶ付録です。
後半では、これらを組み合わせてデータと処理を分けて書く「データ指向プログラミング」（Data-Oriented Programming, DOP）の考え方を扱います。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. レコードのコンパイル結果（javapで見る構造とinvokedynamic）
2. コンパクトコンストラクター
3. equalsの規則と浅い不変性
4. sealedとパターンマッチングの網羅性
5. シリアライズ
6. データ指向設計

### 関連する章

- 第8章「Javaの特殊なクラス形式」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/records-dop/`
