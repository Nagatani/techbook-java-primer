# <b>22章</b> <span>ドキュメントと外部ライブラリ</span> <small>チーム開発を支える技術</small>

## 本章の学習目標

### この章で学ぶこと

グループで1つのプログラムを作ると、ほかの人が書いたメソッドに何を渡せばよいのか、`null`を返すことがあるのかが、コードを読まないとわからない場面がよくあります。
また、記事で見つけたライブラリを使おうとして、JARをどこに置けばコンパイルできるのかで止まりがちです。
この章では、この2つの困りごとを解決する道具を学び、次のことができるようになります。

1. Javadoc
    - クラスとメソッドに、`@param`・`@return`・`@throws`を使ったJavadocコメントを書ける
    - `javadoc`コマンドかIntelliJ IDEAで、日本語が化けないようにAPIドキュメントを生成できる
2. クラスパスとMaven
    - 外部ライブラリのJARをクラスパスに加えて、コンパイル・実行できる
    - `pom.xml`に依存関係を書き、`mvn dependency:tree`で実際に使われる版を確かめられる
3. ライブラリの選び方と使い方
    - 目的・保守の状況・ライセンス・推移的な依存・脆弱性を確かめて、ライブラリを選べる
    - Gsonで、オブジェクトとJSONを相互に変換できる

### この章を始める前に

この章を学習する前に、事前に習得しておくべき知識があります。
とくに重要なのは以下の内容です。

- 第4章のカプセル化とクラス設計（アクセス制御、コンストラクター）
- 第13章の例外処理（try-catch、例外の種類）
- 第14章のファイルI/O（基本的なI/O操作）
- HTMLの基礎知識

次の知識があると、より理解が深まります。

- 第21章のユニットテスト（テストコードの作成）
- JSONデータ形式の理解
- ソフトウェア開発プロセスの基本理解

## Javadocによるドキュメント

Javaには、ソースコード内に記述した特定の形式のコメントから、API仕様書（HTML形式）を自動生成するJavadocというツールが標準で備わっています。
Oracleが提供するJavaの公式APIドキュメントも、このJavadocによって生成されています<span class="footnote">JavadocはJDK 1.0から付属しているツールです。Java 25のAPIドキュメントは`https://docs.oracle.com/en/java/javase/25/docs/api/`で読めます。</span>。

自分ひとりで書いて提出する課題では、Javadocを書く必要を感じにくいものです。
必要になるのは、ほかの人が書いたクラスを使うときや、数週間前に自分が書いたメソッドを使い直すときです。
IntelliJ IDEAでは、呼び出しているメソッドの名前にマウスのカーソルを重ねるとJavadocが表示されるので、書いておけば定義を開かずに使い方がわかります。

### Javadocコメントの書き方

Javadocコメントは `/**` で始まり、`*/` で終わります<span class="footnote">Java 23からは、`///`で始まる行コメントにMarkdownで書くドキュメントコメントも使えます（JEP 467）。本書では従来の`/** */`の形を使います。</span>。クラス、フィールド、コンストラクター、メソッドなどの宣言の直前に記述します。

以下の例では、メソッドに対する完全なJavadocコメントの記述方法を示します。このコメントには、最初の行の概要説明、HTMLタグ（`<p>`）を使った詳細説明、そして`@param`・`@return`・`@throws`などのJavadocタグによる構造化された情報が含まれています。

<span class="listing-number">**サンプルコード22-1**</span>

```java
/**
 * 2つの整数の和を計算して返す
 * <p>
 * 計算結果がintの範囲を超える場合は、例外をスローする
 * </p>
 *
 * @param a 加算する最初の整数
 * @param b 加算する2番目の整数
 * @return 2つの整数の和
 * @throws ArithmeticException 計算結果がオーバーフローした場合
 * @see Math#addExact(int, int)
 * @since 1.0
 */
public int add(int a, int b) {
    return Math.addExact(a, b);
}
```

### 主要なJavadocタグ

コメント内では`@`で始まるJavadocタグを使い、構造化された情報を記述します。

| タグ | 説明 |
| :--- | :--- |
| `@param` | メソッドの引数を説明します。`@param 引数名 説明`の形式で記述します |
| `@return` | メソッドの戻り値を説明します |
| `@throws` | メソッドがスローする可能性のある例外を説明します。`@throws 例外クラス名 説明`の形式で記述します |
| `@author` | クラスやインターフェイスの作成者を記述します |
| `@version` | バージョン情報を記述します |
| `@since` | この機能が追加されたバージョンを記述します |
| `@see` | 関連するクラスやメソッドへのリンクを生成します |
| `@deprecated` | 非推奨のAPIであることを示し、代替手段を案内します |

これらのタグは行の先頭に書きます。
説明文の途中には、`{`と`}`で囲むインラインタグを書けます。
`{@code ...}`は中身をコードの書体で表示し、`<`や`>`などの記号もそのまま表示します。
`{@link クラス名#メソッド名}`は、説明文のなかにそのクラスやメソッドへのリンクを作ります。
説明文にはHTMLのタグも使え、`<p>`で段落を分け、`<pre>`で書いた範囲は改行と字下げを保って表示されます。
`@deprecated`タグは説明を書くためのもので、コンパイラーに非推奨を伝えるには`@Deprecated`アノテーションも付けます。

### 実践的なJavadocの例

以下は、実際のプロジェクトで使用されるような、詳細で実用的なJavadocコメントの例です。クラスレベルのコメント、各フィールド、コンストラクター、メソッドに至るまで、包括的なドキュメントを提供しています。

<span class="listing-number">**サンプルコード22-2**　Task.java（1〜20、58〜66、144〜153行目）</span>

```java
/**
 * タスク管理システムのコアクラスである
 * <p>
 * このクラスは、ToDoリストアプリケーションのタスクを表現し、
 * タスクの作成、更新、完了状態の管理を行う
 * </p>
 * 
 * <h2>使用例</h2>
 * <pre>{@code
 * Task task = new Task("買い物", Task.Priority.HIGH);
 * task.increasePriority();
 * task.complete();
 * }</pre>
 * 
 * @author Taro Yamada
 * @version 2.0
 * @since 1.0
 * @see Priority
 */
public class Task {
    // ...
    /**
     * 指定されたタイトルと優先度で新しいタスクを作成する
     * 
     * @param title タスクのタイトル（null不可、空文字不可）
     * @param priority タスクの優先度（null不可）
     * @throws IllegalArgumentException titleがnullまたは空文字、
     *         またはpriorityがnullの場合
     */
    public Task(String title, Priority priority) {
    // ...
    /**
     * タスクの概要を文字列で返す
     * 
     * @return タスクのIDとタイトルを含む文字列
     * @deprecated 詳しい情報を含む {@link #toDetailedString()} を使う
     */
    @Deprecated(since = "2.0", forRemoval = true)
    public String getSummary() {
        return "Task[id=%d, title='%s']".formatted(id, title);
    }
```

Javadocは、ほかの人が使う`public`なクラスとメソッドに書きます。
何をするのかを1文で書き、`@param`・`@return`・`@throws`で引数・戻り値・例外を説明します。
メソッド名を言い換えただけの説明は役に立ちません。
`getName()`に「名前を返す」と書いても、読む人が新しく知ることは何もないからです。
書くべきなのは、引数として受け付ける値の範囲や`null`を渡したときの扱いのように、使う側が知りたいことです。

### Javadocの生成方法

#### コマンドライン（javadoc）

```bash
# 基本的な使用方法
javadoc -d doc -author -version -private MyClass.java

# 複数ファイル、パッケージ指定
javadoc -d doc -sourcepath src -subpackages com.example -author -version

# 文字エンコーディング指定（日本語対応）
javadoc -d doc -encoding UTF-8 -charset UTF-8 -author -version *.java

# カスタムタイトルとウィンドウタイトル
javadoc -d doc -windowtitle "タスク管理API" -doctitle "タスク管理システム API仕様書" *.java
```

#### IntelliJ IDEA

メニューの`Tools` → `Generate JavaDoc...`から生成できます。
主な設定は次のとおりです。

- 「Output directory」に出力先（`doc`など）を指定する
- 「Other command line arguments」に`-encoding UTF-8 -charset UTF-8`を指定する
- 著者情報やバージョン情報を含める場合は`-author`、`-version`オプションを加える

## 外部ライブラリの利用

現代のソフトウェア開発では、車輪の再発明を避け、高品質な外部ライブラリを活用するのが一般的です。JSONの読み書き、ログの出力、テストなど、よく使う機能の多くにはオープンソースのライブラリがあります。

### オープンソースエコシステムの歴史 {.advanced}

Javaのオープンソースエコシステムは、オープンソースの開発を支える団体やツールとともに広がってきました。

主な出来事は次のとおりです。

1. 1999年
    + Apache Software Foundationの設立
2. 2004年
    + Maven 1.0とSpring Framework 1.0のリリース
3. 2008年
    + GitHubのサービス開始。ソースコードを公開して共同で開発するスタイルが広まる

### ライブラリ利用の技術的利点

外部ライブラリを使うと、すでに誰かが書いたコードを再利用できます。
同じ処理を自分で書き直さずに済むので、DRY原則（Don't Repeat Yourself）に沿ったプログラムになります。
しかも、広く使われているライブラリは多くの開発者がテストし、レビューしているため、自分で一から書いたコードより品質を保ちやすくなります。

実装済みの機能をすぐに使えるので、開発の速度も上がります。
また、業界で標準となっている方法やパターンをそのまま取り入れられるので、開発の進め方をそろえやすくなります（標準化）。

保守の面でも利点があります。
ライブラリにバグやセキュリティ上の問題が見つかると、提供元が修正版を公開します。
利用する側はライブラリのバージョンを上げるだけで、その修正を取り込めます。

ただし、学習中は、ライブラリを使うかどうかを利点だけで決めません。
課題で求められている処理（集計や検索など、その章で学ぶもの）は自分で書きます。
JSONやCSVの解析のように仕様が決まっていて誤りやすい処理は、ライブラリか標準APIに任せます。
課題では、課題文で指定されたライブラリだけを使ってください。

### クラスパスとは

Java仮想マシン（JVM）がプログラムの実行時に必要なクラスファイル（`.class`ファイル）や、それをまとめたJARファイルを探す場所（ディレクトリやファイルのパス）をクラスパスと呼びます。
外部ライブラリを利用するには、そのライブラリのJARファイルをクラスパスに含める必要があります。
JARファイルは、多数のクラスファイルを1つにまとめたファイルで、ライブラリはふつうこの形で配布されます。

クラスパスは、`javac`や`java`コマンドの`-cp`（`-classpath`）オプションで指定します。
次の例では、カレントディレクトリ（`.`）と`lib`ディレクトリのGsonのJARファイルをクラスパスに含めています。
macOSやLinuxでは区切りに`:`を、Windowsでは`;`を使います<span class="footnote">Windowsで`;`を使うのは、`C:\lib`のようにドライブ名に`:`を使うためです。環境変数`PATH`の区切りも同じ使い分けです。</span>。

```bash
javac -cp .:lib/gson-2.15.0.jar Main.java
java -cp .:lib/gson-2.15.0.jar Main
```

自分のプログラムをJARファイルにまとめる方法は、第23章「ビルドとデプロイ」で学びます。

### 依存関係管理ツール：Maven

JARファイルを手動でダウンロードしてクラスパスに加えるやり方では、そのライブラリが依存するライブラリも探して加えなければならず、版を上げるたびに同じ作業を繰り返します。そこで、MavenやGradleといった依存関係管理ツール（ビルドツール）を使うのが現代の標準的な開発スタイルです。

#### Mavenの設計の考え方

Mavenは2002年にJason van Zylが開発しました<span class="footnote">Mavenは、イディッシュ語で「知識を蓄える者」を意味する言葉です。ApacheのJakarta Turbineというプロジェクトのビルドを簡単にするために作られました。</span>。
その設計は、いくつかの明確な原則に基づいています。

1つ目の「Convention over Configuration」（設定より規約）は、ファイルの置き場所などをMavenの決めた規約に従わせて、プロジェクトごとに書く設定を減らす考え方です。
2つ目は「Declarative Build」（宣言的なビルド）です。
ビルドの手順を1つずつ書くのではなく、何を作りたいかを`pom.xml`に宣言します。

3つ目は依存関係の管理（Dependency Management）です。
Mavenは、推移的な依存関係（依存ライブラリがさらに依存するライブラリ）も自動で解決します。
4つ目として、ライブラリなどの成果物（アーティファクト）を中央のリポジトリで集中して管理し、各プロジェクトはそこから取得します<span class="footnote">ここでのリポジトリは成果物を置く場所のことです。第21章と第24〜26章で使う、データの保存を隠すクラスとしての「リポジトリ」とは別の意味です。</span>。

Mavenでは、`pom.xml`という設定ファイルに利用したいライブラリの名前とバージョンを記述するだけで、ライブラリの管理が完結します。
Mavenが必要なJARファイルをMaven Central Repositoryなどのリポジトリから自動的にダウンロードし、クラスパスも自動で設定します。

<div class="figure">

![Mavenが依存ライブラリを用意する流れ](images/diagrams/chapter22-maven-dependency.svg)

</div>

#### Mavenのプロジェクトを作る

Mavenを使うには、プロジェクトをMavenの形で作ります。
IntelliJ IDEAでは、新しいプロジェクトを作るときにビルドシステムとして「Maven」を選ぶと、`pom.xml`とMavenの規約どおりのディレクトリ（ソースは`src/main/java`、テストは`src/test/java`）を持つプロジェクトができます。
IntelliJ IDEAはMavenを内蔵しているので、IDEのなかで使うだけならMavenを別にインストールする必要はありません。
コマンドラインで`mvn`コマンドを使うときは、付録A「開発環境の構築」の手順でMavenをインストールします<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/environment-setup/`</span>。
コマンドラインでプロジェクトを作る方法は、本章の「実践的な開発フロー」で紹介します。

#### `pom.xml`での依存関係の記述

たとえば、Googleが開発したJSONライブラリであるGsonを利用したい場合、`pom.xml`の`<dependencies>`セクションに以下のように記述します。

<span class="listing-number">**サンプルコード22-3**</span>

```xml
<dependencies>
    <!-- 他の依存関係... -->
    <dependency>
        <groupId>com.google.code.gson</groupId>
        <artifactId>gson</artifactId>
        <version>2.15.0</version>
    </dependency>
</dependencies>
```

`groupId`、`artifactId`、`version`は、ライブラリを一意に識別するための座標（coordinates）です。これらの情報は、Maven Centralなどのリポジトリサイトで検索できます<span class="footnote">Maven Centralに登録されたライブラリは、`https://central.sonatype.com/`で検索できます。</span>。

#### 依存関係解決のアルゴリズム

Mavenは、依存関係を次の順に解決します。

1. `pom.xml`に書いた直接の依存関係を集める
2. それらがさらに依存するライブラリ（推移的な依存関係）をたどって集める
    + 除外の設定（`exclusions`）で指定したライブラリはたどらない
3. 同じライブラリの異なるバージョンが見つかったら、1つに決める
    + 依存関係の木で自分のプロジェクトにもっとも近いものを選ぶ（nearest wins）。近さが同じなら、`pom.xml`で先に書かれたほうを選ぶ
4. スコープに応じて、コンパイル・実行・テストのそれぞれで使うライブラリを決める
    + 既定の`compile`はコンパイルにも実行にも使い、`test`はテストのときだけ使う。ほかに、実行のときだけ使う`runtime`と、実行環境が用意するので配布物に含めない`provided`がある

### 外部ライブラリの利用例（Gson）

`pom.xml`に上記の設定を追加したら、IntelliJ IDEAのエディターに表示される「Load Maven Changes」のボタンを押して、Mavenの設定を読み込み直します。
すると、IntelliJ IDEAがGsonライブラリをダウンロードします。
その後は、自分のコードから`import`してライブラリの機能を利用できます。
Mavenを初めて使うときによくある誤りは、`pom.xml`を書き換えたあとに読み込み直しを忘れ、`import`の行が赤く表示されたままになることです。
`groupId`・`artifactId`・`version`のどれかを打ち間違えても、Mavenはライブラリを見つけられず、読み込みが失敗します。

次の例では、`@SerializedName`アノテーションによるJSONのフィールド名の指定、`transient`<span class="footnote">`transient`は、第14章「ファイルI/O」の直列化で学んだ修飾子です。Gsonも、この修飾子を付けたフィールドをJSONに含めません。</span>によるフィールドの除外、`GsonBuilder`による整形出力の設定を示します。

<span class="listing-number">**サンプルコード22-4**　TodoItem.java（9〜19行目）、GsonAdvancedExample.java（8〜18、30〜43行目）</span>

```java
public class TodoItem {
    @SerializedName("task_title")  // JSONのフィールド名を指定
    private String title;
    
    private boolean completed;
    
    // transientを付けたフィールドはJSONに含めない
    private transient String internalId;
    
    private String createdAt;
    private List<String> tags;

public class GsonAdvancedExample {
    public static void main(String[] args) {
        // 1. カスタマイズされたGsonインスタンスの作成
        Gson gson = new GsonBuilder()
            .setPrettyPrinting()  // 整形された出力
            .create();
        
        // 2. オブジェクトのシリアライズ
        TodoItem task = new TodoItem("買い物", false);
        String json = gson.toJson(task);
        IO.println("Pretty JSON:\n" + json);
        // ...
        // 4. 複雑なデシリアライズ
        String complexJson = """
            {
                "task_title": "プログラミング",
                "completed": false,
                "createdAt": "2024-01-20 10:30:00",
                "tags": ["study", "java", "important"]
            }
            """;
        
        TodoItem loadedTask = gson.fromJson(complexJson, TodoItem.class);
        IO.println("\nLoaded Task: " + loadedTask.getTitle());
    }
}
```

実行結果：

```
Pretty JSON:
{
  "task_title": "買い物",
  "completed": false,
  "createdAt": "2026-11-08 19:58:50",
  "tags": [
    "work",
    "important"
  ]
}

Tasks JSON:
[
  {
    "task_title": "買い物",
    "completed": false,
    "createdAt": "2026-11-08 19:58:50",
    "tags": [
      "work",
      "important"
    ]
  },
  {
    "task_title": "勉強",
    "completed": true,
    "createdAt": "2026-11-08 19:58:50",
    "tags": [
      "work",
      "important"
    ]
  },
  {
    "task_title": "運動",
    "completed": false,
    "createdAt": "2026-11-08 19:58:50",
    "tags": [
      "work",
      "important"
    ]
  }
]

Loaded Task: プログラミング
```

`createdAt`には実行した日時が入るため、実行するたびに値が変わります。

### Jackson - 多機能なJSONライブラリ

Jacksonは、Gsonと並んで広く使われているJSONライブラリで、Spring Frameworkなどを使う業務アプリケーションでよく出会います。
本書の第16章と演習では、依存が1つで設定なしに使えるGsonを使います。
ただ、第26章の演習のように2つを比べて選ぶ場面もあるので、サンプルコード22-4と同じ内容をJacksonで書いた例を見ておきます<span class="footnote">本書のコードは、Jackson 2の系列（groupIdは`com.fasterxml.jackson.core`、使うのは`jackson-databind`）で書いています。2025年10月に公開されたJackson 3では、groupIdとパッケージ名が`tools.jackson`で始まる名前に変わりました。</span>。

<span class="listing-number">**サンプルコード22-5**　TodoItem.java（5〜32行目）、JacksonExample.java（5〜26行目）</span>

```java
public class TodoItem {
    @JsonProperty("task_title")  // JSONの名前を指定
    private String title;

    private boolean completed;

    // @JsonIgnoreを付けたフィールドはJSONに含めない
    @JsonIgnore
    private String internalId;

    private List<String> tags;

    // JSONから読むときは、引数のないコンストラクターで作る
    public TodoItem() {
    }

    public TodoItem(String title, boolean completed, List<String> tags) {
        this.title = title;
        this.completed = completed;
        this.tags = tags;
        this.internalId = "id-" + title.hashCode();
    }

    // Jacksonは、ゲッターのあるフィールドを読み書きする
    public String getTitle() { return title; }
    public boolean isCompleted() { return completed; }
    public List<String> getTags() { return tags; }
}

public class JacksonExample {
    public static void main(String[] args)
            throws JsonProcessingException {
        ObjectMapper mapper = new ObjectMapper();

        // オブジェクトからJSONへ（整形して書き出す）
        TodoItem task = new TodoItem("買い物", false,
                List.of("work", "important"));
        String json = mapper.writerWithDefaultPrettyPrinter()
                .writeValueAsString(task);
        IO.println(json);

        // JSONからオブジェクトへ
        String input = """
                {"task_title": "プログラミング", "completed": false,
                 "tags": ["study", "java"]}
                """;
        TodoItem loaded = mapper.readValue(input, TodoItem.class);
        IO.println("読み込んだタスク: " + loaded.getTitle()
                + " " + loaded.getTags());
    }
}
```

実行結果：

```
{
  "completed" : false,
  "tags" : [ "work", "important" ],
  "task_title" : "買い物"
}
読み込んだタスク: プログラミング [study, java]
```

サンプルコード22-4のGsonと比べると、違いは次の点です。

- 変換の入り口
    + Gsonの`Gson`の代わりに`ObjectMapper`を使う。オブジェクトからJSONへは`toJson`の代わりに`writeValueAsString`、JSONからオブジェクトへは`fromJson`の代わりに`readValue`を呼ぶ
- JSONの名前とフィールドの除外
    + `@SerializedName`の代わりに`@JsonProperty`を、`transient`の代わりに`@JsonIgnore`を付ける
- フィールドの読み書き
    + Gsonはフィールドを直接読み書きするが、Jacksonは基本的にゲッターのあるものだけを扱い、読み込むときは引数のないコンストラクターでオブジェクトを作る
- 整形した出力
    + Gsonは作るときに`setPrettyPrinting()`を指定し、Jacksonは書き出すときに`writerWithDefaultPrettyPrinter()`を使う
- 例外
    + Jackson 2の`writeValueAsString`と`readValue`は検査例外の`JsonProcessingException`をスローするので、`throws`で宣言するかtry-catchで受け取る。Gsonの`toJson`と`fromJson`がスローするのは非検査例外である

実行結果のように、JSONの項目の順はフィールドを書いた順になるとは限りません。
順を決めたいときは、クラスに`@JsonPropertyOrder`を付けます。
`List<TodoItem>`のような型引数を持つ型への変換は、付録W「外部ライブラリの使用例」の「Jackson - 多機能なJSONライブラリ」で紹介しています<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/library-examples/`</span>。

### Apache Commons - ユーティリティライブラリ集 {.advanced}

Apache Commonsは、Javaの標準APIを補うユーティリティのライブラリ群で、文字列の操作のCommons Lang、ファイルとストリームの操作のCommons I/Oなど、目的ごとに分かれています。
`null`を渡しても例外をスローしない`StringUtils`や、ディレクトリの大きさを1行で求める`FileUtils`など、標準APIでは何行も要る処理を短く書けます。
ただし、ファイル全体の読み書きのように第14章の`Files`クラスで足りる処理なら、標準APIで書きます。
詳しい説明とコード例は付録W「外部ライブラリの使用例」の「Apache Commons - ユーティリティライブラリ集」にあります<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/library-examples/`</span>。

### そのほかのよく使われるライブラリ

Gson・Jackson・Apache Commonsのほかにも、Javaでよく使われるライブラリがあります。
どれも本書の演習では使いませんが、ほかの人のコードを読むときに出会うことがあります。

| ライブラリ | 役割 | 標準APIとの関係 |
|---|---|---|
| OkHttp | HTTP通信（接続の再利用、キャッシュ、再試行） | 単純な通信なら第16章の`HttpClient`で足りる |
| Lombok | `@Getter`などのアノテーションで、getterやコンストラクターをコンパイル時に生成する | データを運ぶだけのクラスは第8章のRecordで簡潔に書ける |
| Guava | 標準にないコレクション（`Multimap`・`BiMap`など）、キャッシュ、文字列の分割と結合 | 不変コレクションや文字列の結合などは、標準の`List.of`や`String.join`でもできる |

これらのライブラリの依存関係の書き方と使用例も、JacksonやApache Commonsと同じく付録Wで紹介しています。

### 外部ライブラリ選定の指針

ライブラリを選ぶときは、まず目的に合うかを確かめ、そのうえで成熟度と信頼性、ライセンス、依存関係の管理、セキュリティの観点から評価します。
最後に、プロジェクトに加えたときの負担として、大きさ・Javaの版・取り替えやすさも見ます。

#### 目的に合うか

- 機能
    + 必要な機能がそろっているかを、公式のドキュメントの機能一覧で確かめる
- 試作
    + 小さなプログラムを書き、自分が実際に扱うデータで動かしてみる

ダウンロード数や評判がよくても、自分の入力で期待どおりに動くとは限りません。

#### ライブラリの成熟度と信頼性

- リリース履歴
    + 安定版がリリースされているか（1.0以上）
- 更新頻度
    + 定期的にメンテナンスされているか
- コミュニティ
    + 活発なコミュニティが存在するか
- 採用実績
    + 大規模プロジェクトで採用されているか

#### ライセンスの確認

ライブラリのライセンスは、そのライブラリのpom.xmlの`<licenses>`要素で確かめられます。

<span class="listing-number">**サンプルコード22-6**</span>

```xml
<!-- ライブラリのpom.xmlに書かれたライセンスの情報 -->
<licenses>
    <license>
        <name>Apache License, Version 2.0</name>
        <url>https://www.apache.org/licenses/LICENSE-2.0.txt</url>
    </license>
</licenses>
```

ライセンスによって、ライブラリを使うときの条件が変わります。
Apache License 2.0は商用で利用でき、特許の扱いを定めた条項を含みます。
MIT Licenseは、著作権表示とライセンスの文を残せば改変や商用での利用もできる、制限の少ないライセンスです。

注意が要るのはGPL<span class="footnote">GPLはGNU General Public Licenseの略で、フリーソフトウェア財団（FSF）が定めたライセンスです。LGPLのLはLesser（以前はLibrary）を表します。</span>です。
GPLのライブラリを組み込んだプログラムを配布するときは、そのプログラムのソースコードも公開する義務があるため、商用の製品に使うときは慎重に判断します。
LGPLはこの義務を緩めたもので、ライブラリをリンクして使うだけなら、自分のプログラムのソースコードを公開する義務はありません。
学生にとって身近なのは、課題をGitHubで公開するときや、卒業研究で作ったツールを人に配るときです。
ライブラリのJARを同梱して配るなら、そのライセンスの文と著作権表示も一緒に付けます。
GPLのライブラリを組み込んだツールを配るなら、ツールのソースコードもGPLの条件で公開します。

#### 依存関係の管理

第21章で使ったJUnitやMockitoのように、テストのときだけ使うライブラリは、`<scope>test</scope>`を指定して依存関係に加えます。
次の例では、ライブラリのバージョンを`<properties>`にまとめて管理しています。

<span class="listing-number">**サンプルコード22-7**</span>

```xml
<!-- バージョン管理のベストプラクティス -->
<properties>
    <!-- バージョンを一元管理 -->
    <jackson.version>2.23.0</jackson.version>
    <commons.lang.version>3.22.0</commons.lang.version>
    <junit.version>6.1.3</junit.version>
</properties>

<dependencies>
    <dependency>
        <groupId>com.fasterxml.jackson.core</groupId>
        <artifactId>jackson-databind</artifactId>
        <version>${jackson.version}</version>
    </dependency>
    
    <!-- テスト用ライブラリはscopeを指定 -->
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>${junit.version}</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

#### セキュリティの考慮事項

使っているライブラリに脆弱性が見つかることがあります。
OWASP Dependency-Checkは、プロジェクトの依存ライブラリを、公開されている脆弱性のデータベースと照らし合わせて調べるツールです。
次のように`pom.xml`の`<build>`の`<plugins>`に加えると、`mvn verify`を実行したときに検査が行われ、結果のレポートが`target`ディレクトリに作られます<span class="footnote">脆弱性のデータベースは初回の実行時にダウンロードするため、時間がかかります。米国のNVD（National Vulnerability Database）のAPIキーを取得して設定すると、ダウンロードが速くなります。</span>。

<span class="listing-number">**サンプルコード22-8**</span>

```xml
<!-- 依存関係の脆弱性チェックプラグイン -->
<plugin>
    <groupId>org.owasp</groupId>
    <artifactId>dependency-check-maven</artifactId>
    <version>13.0.0</version>
    <executions>
        <execution>
            <goals>
                <goal>check</goal>
            </goals>
        </execution>
    </executions>
</plugin>
```

#### 大きさ・Javaの版・取り替えやすさ

- 大きさ
    + JARファイルの大きさを、推移的な依存も含めて合計する。配布するアプリケーションがその分だけ大きくなる
- Javaの版
    + プロジェクトで使うJavaの版で動くか、新しいJavaで警告が出ないかを確かめる
- 取り替えやすさ
    + ライブラリを呼び出す場所を1つのクラスにまとめておくと、あとで別のライブラリに替えるときに直す範囲が狭くなる

#### ライブラリの組み合わせ例

Webアプリケーション開発でよく使われる組み合わせを、Mavenの座標（groupId:artifactId）で示します。
pom.xmlには、それぞれを前述の`<dependency>`要素として書きます。
バージョンは更新が続くため、使うときにMaven Centralで最新の安定版を確かめて指定します。

| 用途 | ライブラリ（groupId:artifactId） |
|------|------|
| Webフレームワーク | org.springframework.boot:spring-boot-starter-webmvc |
| JSON処理 | tools.jackson.core:jackson-databind |
| データベースアクセス | org.springframework.boot:spring-boot-starter-data-jpa |
| ユーティリティ | org.apache.commons:commons-lang3 |
| ログ | ch.qos.logback:logback-classic |
| テスト（scopeはtest） | org.junit.jupiter:junit-jupiter |
| テスト（scopeはtest） | org.mockito:mockito-junit-jupiter（JUnitと組み合わせるとき。第21章） |

Spring Boot 4では、Webアプリケーション用のスターターの名前が`spring-boot-starter-web`から`spring-boot-starter-webmvc`に変わりました。
また、Spring Boot 4はJSONの処理にJackson 3を使うため、表のJacksonはJackson 3の座標にしています。

### 実践的な開発フロー

Mavenを使った開発では、次のようなコマンドを使います。

```bash
# 1. プロジェクトの初期化（ひな形からプロジェクトを作る）
mvn archetype:generate -DgroupId=com.example -DartifactId=myapp \
    -DarchetypeArtifactId=maven-archetype-quickstart -DarchetypeVersion=1.5 \
    -DinteractiveMode=false

# 2. コンパイル（pom.xmlに書いた依存ライブラリもダウンロードされる）
mvn compile

# 3. テストを実行し、JARファイルを作る（targetディレクトリに作られる）
mvn package

# 4. 依存関係ツリーの確認
mvn dependency:tree

# 5. 不要な依存関係の検出
mvn dependency:analyze

# 6. 最新バージョンの確認
mvn versions:display-dependency-updates

# 7. ローカルリポジトリのクリア（ダウンロードしたファイルが壊れたとき）
mvn dependency:purge-local-repository
```

`-DinteractiveMode=false`を付けないと、ひな形の種類や設定を1つずつ尋ねられます。
`-DarchetypeVersion`でひな形の版を指定しないと、環境によっては古い版のひな形が使われ、できる`pom.xml`の中身が本書の説明と変わります。
ひな形から作った`pom.xml`には、コンパイルの対象とするJavaのバージョンが書かれています（版1.5のひな形では17）。
本書のコードは`IO`クラスなどJava 25の機能を使うため、`pom.xml`の`<properties>`にある`maven.compiler.release`の値を`25`に書き換えます。
ひな形から作るときに`-DjavaCompilerVersion=25`を付けると、はじめから`25`になります。

`mvn compile`や`mvn package`の`compile`・`package`は、ビルドの段階（フェーズ）の名前です。
Mavenのビルドは、`compile`（コンパイル）→`test`（テストの実行）→`package`（JARの作成）→`verify`（検査）のように決まった順に進み、あるフェーズを指定すると、それより前のフェーズもすべて実行します。
そのため、`mvn package`を実行するとテストも実行され、テストが失敗するとJARは作られません。
各フェーズで実際の作業をするのはプラグインで、プラグインが持つ1つ1つの作業をゴールと呼びます。
`pom.xml`の`<build>`の`<plugins>`にプラグインを書いて`<goal>`でゴールを指定すると、そのゴールがフェーズの途中で実行されます。
第21章のJaCoCoや、本章のOWASP Dependency-Checkは、この書き方で組み込んでいます。
`mvn dependency:tree`のように「プラグイン名:ゴール名」と書くと、フェーズとは関係なくゴールを1つだけ実行します。

> **コラム：Log4Shell――ライブラリ1つで世界中が慌てた日**{.column-section}
>
> 2021年12月10日、Javaのログ出力ライブラリApache Log4j 2の脆弱性（CVE-2021-44228、通称Log4Shell）が、米国の脆弱性データベースNVDに登録されました。
> 深刻度の指標CVSSの点数は、最大の10.0でした。
> ログに書き出す文字列に`${jndi:ldap://…}`のような特別な書き方が含まれていると、Log4jがそれを解釈して外部のサーバーにつなぎ、そこから読み込んだコードを実行してしまう、というものです。
>
> 恐ろしいのは、攻撃者が文字列をログに書かせるだけでよかったことです。
> 利用者が入力した名前や、ブラウザーが送ってくる情報をログに残すのは、ごく普通の処理です。
> 修正は、まず2.15.0でこの機能が既定で無効になり、2.16.0で機能そのものが取り除かれました。
>
> 著者がフリーランスとして関わっていた仕事でも、この対応に追われました。
> 使っているソフトウェアの更新があちこちで必要になり、更新し漏れた場所が残っていないかを確かめるのが大変でした。
>
> 版を上げる前に、まず答えなければならないのは「自分のシステムはLog4jを使っているのか」という問いです。
> 自分では`pom.xml`に書いていなくても、使っているライブラリが推移的な依存としてLog4jを取り込んでいることがあるからです。
> この節で学んだ`mvn dependency:tree`や、脆弱性のデータベースと照らし合わせるOWASP Dependency-Checkを使えば、こうしたときにすぐ答えを出せます。
>
> ライブラリを使うと、他人の書いた大量のコードを自分のシステムに取り込むことになります。
> 何に依存しているかを把握しておくこと、更新をためずに版を上げ続けることは、便利さと引き換えに引き受ける、エンジニアの日々の仕事です。

### もう1つのビルドツール：Gradle {.advanced}

Gradleも、Mavenと同じく依存関係の管理とビルドを行うツールで、Androidアプリの開発では標準のビルドツールとして使われています。
設定は`pom.xml`のXMLではなく`build.gradle`に書きますが、ライブラリはMavenと同じ座標で指定し、Maven Centralから取得します。
本書では、ビルドツールの例としてMavenを使います。
設定が`pom.xml`のXMLにそのまま書かれていて、何を指定しているかを読み取れるからです。
Gradleの書き方は、Androidアプリの開発に進んでGradleに出会ったときに覚えれば間に合います。
`build.gradle`の書き方とGradle Wrapperについて、詳しい説明とコード例は付録V「高度なビルドとデプロイメント技術」の「Gradleの基本」にあります<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/build-and-deploy/`</span>。

## よくあるエラーと対処法

ドキュメントの生成や外部ライブラリの利用では、コードそのものではなく、コメントの書き方や依存関係、クラスパスの設定が原因でエラーが起こります。本章の内容に関連して出会いやすいエラーは次のとおりです。

- Javadocの生成エラー
    + タグの構文やHTMLタグの誤り、文字エンコーディングの指定漏れ（`-encoding UTF-8`）が原因になる
- 依存関係の競合
    + 同じライブラリの異なるバージョンが、直接または推移的な依存として混在する
    + `mvn dependency:tree`でどの版が選ばれたかを確かめ、使う版を`pom.xml`に直接書くか、`<exclusions>`で推移的な依存を除く
- ライブラリのバージョン管理の問題
    + 脆弱性のある古いバージョンを使い続けたり、バージョン範囲の指定で予期しない版が選ばれたりする
    + バージョンの一元管理（サンプルコード22-7）と脆弱性のチェック（サンプルコード22-8）で防ぐ
- APIの非互換性
    + 新しい版で加わったメソッドを使ったコードを古い版で実行すると`NoSuchMethodError`が発生する。廃止予定のAPIは将来の版で削除される
- クラスパスの問題
    + コンパイル時と実行時のクラスパスが異なると、`NoClassDefFoundError`や`ClassNotFoundException`が発生する
- 設定ファイルの読み込みと型変換のエラー
    + 設定ファイルが見つからない、設定値を期待する型に変換できないといった原因がある
- ライブラリの組み合わせの問題
    + 複数のログフレームワークやJSONライブラリが混在すると、動作が不安定になる

エラーの例とエラーメッセージ、修正したコードや設定（コンパイルできる全文を含む）は、GitHubリポジトリにまとめています。<br>
`https://github.com/Nagatani/techbook-java-primer/blob/main/appendix/common-errors/chapters/chapter22.md`

## まとめ

Javadocは`public`なクラスとメソッドに、何をするかの1文と`@param`・`@return`・`@throws`を書けば十分です。

学習中は、その章で学ぶ処理は自分で書き、仕様が決まっていて誤りやすい処理だけをライブラリか標準APIに任せます。
ライブラリを加えるか迷ったら、自分が扱うデータで試作して、目的に合うかを確かめるのが先です。
合うとわかったら、保守が続いているか、ライセンスに配布の条件がないか、推移的な依存と脆弱性はどうかを見ます。
大きさ・Javaの版・取り替えやすさは、最後に確かめます。
本書がJSONにGsonを使うのも、依存が1つで、設定を書かずにすぐ使えるからです。

この章でいちばん持ち帰ってほしいのは、ライブラリを1つ加えると、そのライブラリが依存するコードもまとめて取り込むということです。
Log4Shellのコラムのように「このライブラリを使っているか」と聞かれたとき、`mvn dependency:tree`ですぐに答えられるようにしておきます。

この章ではほかの人が作ったJARを自分のプログラムに取り込みましたが、次の第23章では逆に、自分のプログラムをJARにまとめてほかの人のパソコンで動かします。

## 章末演習

### 演習課題へのアクセス

本章の演習課題は、GitHubリポジトリで提供されています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/exercises/chapter22/`

### 課題構成

本章の演習は、題材ごとに2つのフォルダーに分かれています。
どちらのフォルダーにも、基礎課題（`basic/`）、発展課題（`advanced/`）、チャレンジ課題（`challenge/`）と解答例（`solutions/`）があります。

- `documentation/`
    + Javadocによるドキュメントの作成と、ライブラリの利用
- `api-design/`
    + APIドキュメントとライブラリの設計

`documentation/`の課題は、次の順に進みます。

1. 基礎課題
    + Javadocコメントの記述と、APIドキュメント・使用例・READMEの作成
2. 発展課題
    + ユーティリティライブラリの開発とドキュメントの整備
3. チャレンジ課題
    + JSONを解析するライブラリのプロジェクトを一通り作る

詳細な課題内容と実装のヒントは、各課題フォルダー内のREADME.mdを参照してください<span class="footnote">たとえば`documentation/`の基礎課題は`https://github.com/Nagatani/techbook-java-primer/blob/main/exercises/chapter22/documentation/basic/README.md`です。</span>。

基礎課題が完了したら、第23章「ビルドとデプロイ」に進みましょう。
