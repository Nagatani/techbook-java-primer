# <b>付録R</b> <span>Javaメモリモデル</span> <small>Java Memory ModelとHappens-Before関係</small>

## 付録Rについて

第15章で学んだ`synchronized`・`volatile`・Atomicクラスが、なぜスレッドの間で値を正しく受け渡せるのかを、Java言語仕様（JLS）の第17章が決めているJavaメモリモデル（JMM）から説明し、JDK 25で実際に観察しながら確かめる付録です。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. happens-before関係と可視性・原子性
2. 安全な公開とfinalフィールド
3. VarHandleのアクセスモード
4. false sharingと@Contended
5. 仮想スレッドとsynchronized

### 関連する章

- 第15章「マルチスレッドプログラミング」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/java-memory-model/`
