# <b>付録K</b> <span>Enumの高度な活用</span> <small>クラスとしてのenumと設計の例</small>

## 付録Kについて

第8章で学んだenum（列挙型）が、コンパイルされると何になり、JVMとライブラリがそれをどう扱うのかを観察しながら学ぶ付録です。
後半では、enumを使った設計の例（状態機械・ストラテジー・シングルトン・権限・設定）を、体験用のデモで紹介します。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. enumのコンパイル結果と定数ごとの本体
2. インスタンスが増えないしくみ
3. 初期化の順序
4. switchのコンパイル結果
5. EnumSet・EnumMapの内部
6. ordinalに頼る危険
7. enumを使った設計の例

### 関連する章

- 第8章「Javaの特殊なクラス形式」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/enum-patterns/`
