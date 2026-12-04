# <b>7章</b> <span>抽象クラスとインターフェイス</span> <small>契約による柔軟なシステム設計</small>

## 本章の学習目標

### この章で学ぶこと

1. 抽象クラス
    - 共通の処理を親クラスに置き、子クラスに任せたい処理を抽象メソッドとして定められる
2. インターフェイス
    - 継承関係のないクラスに同じ操作を約束させ、インターフェイスの型でまとめて扱える
    - 抽象クラスとインターフェイスのどちらを使うかを、理由を付けて選べる
3. Java 8以降のインターフェイス
    - defaultメソッドで、実装クラスを書き換えずにインターフェイスへ機能を足せる
    - 同じdefaultメソッドを持つ2つのインターフェイスを実装してコンパイルエラーになったときに、オーバーライドして衝突を解消できる
4. 設計パターン
    - Factoryで、利用する側のコードから具体的なクラス名を消せる

### この章を始める前に

第5章の継承と第6章のfinalキーワードを理解していれば準備完了です。

## 抽象化の必要性

第5章の図形描画システム（サンプルコード5-11）では、親クラスの`Shape`に`calculateArea()`を置き、`Circle`などの子クラスでオーバーライドしました。
このとき`Shape`の`calculateArea()`は、どの図形でもないのに0を返していました。
円の面積は「半径 × 半径 × π」、長方形は「幅 × 高さ」と図形ごとに計算方法が異なり、親クラスの段階では決められないからです。

この仮の中身には、困ることが2つあります。
子クラスが`calculateArea()`のオーバーライドを書き忘れてもコンパイルは通り、面積が0の図形として黙って動きます。
また、`new Shape()`で、どの図形でもないインスタンスを作れてしまいます。

このように、共通の機能は決まっているが中身は子クラスに任せたい、という場合に使うのが抽象クラスとインターフェイスです<span class="footnote">これらはオブジェクト指向に特有の手法です。関数型プログラミングでは、関数を引数に取る高階関数や、Haskellの型クラスのようなしくみで、同じように処理の中身をあとから決めます。</span>。
`calculateArea()`を抽象メソッドにすれば、子クラスが書き忘れたときはコンパイルエラーになり、`new Shape()`も書けなくなります。

## 抽象クラスと抽象メソッド

抽象クラス（Abstract Class）とは、不完全な部分を持つ、インスタンス化できないクラスのことです。その不完全な部分が抽象メソッドです。

抽象メソッド（Abstract Method）とは、実装（メソッドの中身の処理）を持たないメソッドのことです。`abstract`修飾子を付け、メソッドの定義（名前、引数、戻り値の型）だけを宣言します。

### 抽象クラスのルール

抽象クラスには、いくつかのルールがあります。
まずもっとも基本的なルールとして、1つでも抽象メソッドを持つクラスは、抽象クラスとして`abstract`修飾子を付けて宣言しなければなりません<span class="footnote">逆に、抽象メソッドを1つも持たないクラスにも`abstract`を付けられます。共通の処理だけを持ち、それ自体のインスタンスは作らせたくない親クラスに使います。</span>。
これはJavaの言語仕様で定められた強制的なルールであり、コンパイラーはこのルールに従わないコードをエラーとして扱います。

次に、`abstract`を付けたクラスは、抽象メソッドの有無にかかわらず、`new`キーワードを使ってインスタンスを生成できません。
抽象メソッドを持つクラスのインスタンスを作れてしまうと、中身のないメソッドを呼び出せることになるからです。

さらに、抽象クラスを継承した子クラスでは、親クラスのすべての抽象メソッドをオーバーライドして実装しなければなりません。
1つでも実装していない抽象メソッドが残る場合は、その子クラスも抽象クラスとして宣言します。
このメカニズムにより、抽象メソッドの実装を強制し、設計上の契約を確実に守らせられます。

### 実践例：`Shape`抽象クラス

「図形」の例を抽象クラスで実装してみましょう。

以下のコードは、図形を表す抽象クラスShapeの実装例です。すべての図形に共通する属性（名前）と振る舞い（表示メソッド）は具体的に実装し、個々の図形で異なる計算方法（面積計算）は抽象メソッドとして定義しています。これにより、共通部分のコード重複を避けながら、子クラスに必要な実装を強制できます。

<span class="listing-number">**サンプルコード7-1**　Shape.java</span>

```java
// 抽象クラス Shape
public abstract class Shape {
    private String name;

    public Shape(String name) {
        this.name = name;
    }

    public String getName() {
        return this.name;
    }

    // 抽象メソッド：実装は子クラスに強制される
    public abstract double getArea();

    // 通常のメソッドも持てる
    public void display() {
        IO.println("これは " + getName() + " です。");
        IO.println("面積は " + getArea() + " です。");
    }
}
```

`Shape`クラスは`getArea()`メソッドの具体的な計算方法を知らないため、このメソッドを抽象メソッドとして宣言します。

### 抽象クラスの継承

子クラスである`Circle`と`Rectangle`は、`Shape`クラスを継承し、それぞれの方法で`getArea()`メソッドを実装します。

<span class="listing-number">**サンプルコード7-2**　Circle.java、Rectangle.java</span>

```java
public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        super("円"); // 親クラスのコンストラクターを呼び出す
        this.radius = radius;
    }

    // 抽象メソッドの実装
    @Override
    public double getArea() {
        return this.radius * this.radius * Math.PI;
    }
}

public class Rectangle extends Shape {
    private double width;
    private double height;

    public Rectangle(double width, double height) {
        super("長方形");
        this.width = width;
        this.height = height;
    }

    @Override
    public double getArea() {
        return this.width * this.height;
    }
}
```

### 抽象クラスの利用

抽象クラスはインスタンス化できませんが、親クラスとしてポリモーフィズムを活用することはできます。

<span class="listing-number">**サンプルコード7-3**　Main.java</span>

```java
public class Main {
    public static void main(String[] args) {
        // コンパイルエラー！ 抽象クラスはインスタンス化できない
        // Shape shape = new Shape("図形");

        Shape circle = new Circle(10.0);
        Shape rectangle = new Rectangle(5.0, 8.0);

        circle.display();    // 円のgetArea()が呼ばれる
        rectangle.display(); // 長方形のgetArea()が呼ばれる
    }
}
```

実行結果：

```
これは 円 です。
面積は 314.1592653589793 です。
これは 長方形 です。
面積は 40.0 です。
```

抽象クラスは、共通のフィールドや実装済みのメソッドを子クラスに引き継ぎつつ、一部のメソッドだけは子クラスに必ず書かせたいときに使います。

## インターフェイス：振る舞いの契約

第5章では、レポートも承認もできるマネージャーのように、複数の能力をクラスの継承では表せないことを見ました。
インターフェイス（Interface）は、クラスがどのような振る舞い（メソッド）を持つべきかを定めた「契約」<span class="footnote">ソフトウェアの部品どうしの約束を「契約」と見る考え方は、バートランド・メイヤーが提唱し、自ら設計したEiffel言語に取り入れた「契約による設計」（Design by Contract）で広まりました。事前条件・事後条件・不変条件による契約の理論は、付録F「ソフトウェア工学の理論的基盤」で扱います。付録Fは`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/theoretical-foundations/`にあります。</span>です。
「契約」という言葉だけでは、何を約束するのかがすぐにはわかりません。
言い換えると、インターフェイスは「このインターフェイスを実装したクラスは、ここに書いたメソッドを必ず持っています」という約束です。
呼び出す側は、相手が実際にはどのクラスかを知らなくても、この約束だけを頼りにメソッドを呼べます。

インターフェイスの中心は、メソッドのシグネチャ（名前、引数、戻り値の型）<span class="footnote">厳密には、Javaの言語仕様でのシグネチャはメソッド名と引数の型の組で、戻り値の型を含みません。戻り値の型だけが異なるメソッドをオーバーロードできないのは、シグネチャが同じになるためです。</span>と定数です。インスタンスフィールドは持てません。
抽象メソッドには実装を書かず、クラスが実装すべきメソッドの仕様だけを列挙します。
ただし、あとで説明する`default`メソッドと`static`メソッド（Java 8以降）、`private`メソッド（Java 9以降）には、インターフェイスでも実装を書けます。
`private`メソッドは、いくつかの`default`メソッドで共通する処理をまとめるためのもので、実装クラスからは呼び出せません。

### インターフェイスのルール

1.  `interface`キーワードを使って宣言する
2.  主なメンバーは、抽象メソッド、定数（`public static final`）、Java 8から追加された`default`メソッドと`static`メソッド、Java 9から追加された`private`メソッド
3.  インターフェイスもインスタンス化できない
4.  クラスは`implements`キーワードを使ってインターフェイスを実装する
5.  インターフェイスを実装したクラスは、そのインターフェイスが持つすべての抽象メソッドを実装しなければならない
6.  クラスは複数のインターフェイスを同時に実装できる（`implements InterfaceA, InterfaceB`のようにカンマで区切る）

6番目の性質は、クラスの単一継承とは異なる大きな特徴です。

### 実践例：`Exportable`と`Archivable`インターフェイス

以下のコードは、異なる機能を表す2つのインターフェイスの定義例です。Exportableインターフェイスはエクスポート機能を、Archivableインターフェイスはアーカイブ機能を契約として定義しています。これらのインターフェイスを実装するクラスは、それぞれの機能を提供することを保証します。

<span class="listing-number">**サンプルコード7-4**　Exportable.java、Archivable.java</span>

```java
public interface Exportable {
    // インターフェイス内のメソッドは自動的に public abstract になる
    void exportToFormat(String format);
}

public interface Archivable {
    void archiveToStorage(String location);
}
```

### インターフェイスの実装

`implements`キーワードを使って、クラスにインターフェイスの振る舞いを実装します。

<span class="listing-number">**サンプルコード7-5**　TextDocument.java</span>

```java
// ExportableとArchivableの両方のインターフェイスを実装する
public class TextDocument implements Exportable, Archivable {
    private String title;
    private String content;

    public TextDocument(String title, String content) {
        this.title = title;
        this.content = content;
    }

    // Exportableインターフェイスのメソッドの実装
    @Override
    public void exportToFormat(String format) {
        IO.println(this.title + "を" + format + "形式でエクスポートします。");
    }

    // Archivableインターフェイスのメソッドの実装
    @Override
    public void archiveToStorage(String location) {
        IO.println(this.title + "を" + location + "にアーカイブします。");
    }
}
```

インターフェイスを使うと、継承関係にない異なるクラスに、共通の機能（契約）を持たせられます。たとえば、「エクスポート可能（`Exportable`）」という性質は、「ドキュメント」だけでなく「レポート」や「データセット」など、まったく異なるクラスも持てます。

次の図は、サンプルコード7-4・7-5のインターフェイスとクラスの関係に、`Exportable`だけを実装するクラスの例（`Report`と`DataSet`）を加えたものです。
点線の三角の矢印は「インターフェイスを実装する」ことを表します。
`TextDocument`は2つのインターフェイスを実装し、`Report`と`DataSet`は継承の関係がなくても、同じ`Exportable`として扱えます。

<div class="figure">

![インターフェイスとそれを実装するクラス](images/diagrams/chapter07-interface-implementation.svg)

</div>

## 抽象クラス vs インターフェイス

どちらも「メソッドの実装を、継承・実装するクラスに強制する」という点で似ていますが、明確な使い分けがあります。

| 特徴 | 抽象クラス | インターフェイス |
| :--- | :--- | :--- |
| 目的 | is-a関係。共通の基盤・性質を共有する | can-do関係。特定の能力・振る舞いを実装する |
| 継承/実装 | `extends`（単一継承のみ） | `implements`（複数実装が可能） |
| メンバー | インスタンスフィールド、コンストラクター、実装済みメソッド、抽象メソッド | 定数、抽象メソッド、default/static/privateメソッド |
| 使い分け | 密接に関連するクラス階層を構築したい場合。<br>共通のコードや状態を共有させたい | 無関係なクラスに共通の機能を持たせたい場合。<br>APIの「契約」を定義したい |

### 経験則

- 迷ったら、まずはインターフェイスで考える
    + 1つのクラスは複数のインターフェイスを実装できるので、あとで別の親クラスを継承したくなっても困らない
- 子クラス間で共通のコードやフィールドをどうしても共有したい場合に、抽象クラスを検討する

## Java 8以降のインターフェイス進化

Java 8以降、インターフェイスは大きく進化しました<span class="footnote">Java 8は2014年3月に公開されました。続くJava 9では、defaultメソッドどうしの共通の処理をまとめるための`private`メソッドも、インターフェイスに書けるようになりました。</span>。
defaultメソッドとstaticメソッドとして、インターフェイスにメソッドの中身を書けます。
既存のインターフェイスにメソッドを足しても、それを実装したクラスを書き換えずに済みます。
実装クラスごとに重複していた処理も、インターフェイスにまとめられます。
defaultメソッドは、同じJava 8で加わったラムダ式（第11章）やStream API（第12章）を、既存のコレクションから使えるようにするためにも導入されました。

この節と次の「高度な設計パターン」の一部のサンプルでは、第6章でも使った`List<String>`のようなリストと、キーと値の組を持つ`Map`を使います。
どちらも第9章「コレクションフレームワーク」で学びます。
ここでは、defaultメソッドやstaticメソッドといったインターフェイスの構造に注目して読んでください。

### defaultメソッドの活用

defaultメソッドは、既存のインターフェイスに新しいメソッドを追加しても、既存の実装クラスが壊れないようにするための機能です。
本書の読者がその恩恵を受けるのは、主に標準ライブラリを使う側としてです。
第11章で使う`forEach`・`sort`・`removeIf`は、Java 8で`Iterable`・`List`・`Collection`の各インターフェイスに加わったdefaultメソッドで、それまでにあったリストのクラスを壊さずに足されました。

<span class="listing-number">**サンプルコード7-6**　DefaultMethodDemo.java</span>

```java
// 最初の版から、多くのクラスが実装しているインターフェイス
interface Greeting {
    String message();

    // あとの版で追加したdefaultメソッド
    // 実装クラスを書き換えなくても、すべての実装クラスで使える
    default String messageTo(String name) {
        return name + "さん、" + message();
    }
}

// defaultメソッドを追加する前から存在する実装クラス（変更していない）
class MorningGreeting implements Greeting {
    @Override
    public String message() {
        return "おはようございます";
    }
}

public class DefaultMethodDemo {
    public static void main(String[] args) {
        Greeting greeting = new MorningGreeting();
        IO.println(greeting.message());
        IO.println(greeting.messageTo("田中"));
    }
}
```

実行結果：

```
おはようございます
田中さん、おはようございます
```

`MorningGreeting`は`messageTo()`を実装していませんが、`Greeting`のdefaultメソッドがそのまま使われます。
もし`messageTo()`を通常の抽象メソッドとして追加していたら、`Greeting`を実装しているすべてのクラスがコンパイルエラーになっていたところです。

Javaの標準ライブラリも、この方法で機能を広げてきました。
Java 8のリリース時点で、コレクション（第9章で学ぶ`ArrayList`や`HashSet`など）が実装する`Collection`インターフェイスには、すでに数多くの実装クラスがありました。
そこで、条件に合う要素をまとめて取り除く`removeIf`などのメソッドを`default`として追加し<span class="footnote">`Iterable`の`forEach`、`List`の`sort`、第12章で学ぶ`Collection`の`stream`も、Java 8でdefaultメソッドとして加わったものです。</span>、既存のクラスを変更せずに新しい機能を使えるようにしました。
このように、defaultメソッドを使うと、APIの後方互換性を保ちながら機能を拡張できます。

#### テンプレートメソッドパターンの実現

`default`メソッドを使うと、テンプレートメソッドパターンをインターフェイスで書けます。
第5章ではこのパターンをクラスの継承で書きました。
しかし、クラスは1つしか継承できません。
インターフェイスで書けば、ほかのクラスを継承しているクラスにも同じ処理の骨格を与えられます。
処理の大枠（アルゴリズムの骨格）をdefaultメソッドで決め、個別のステップは実装クラスに任せます。

<span class="listing-number">**サンプルコード7-7**　DataProcessor.java</span>

```java
// インターフェイスでテンプレートメソッドパターン
public interface DataProcessor {
    // テンプレートメソッド
    default void process() {
        Object data = loadData();
        boolean validated = validate(data);
        if (validated) {
            Object processed = transform(data);
            save(processed);
            onSuccess();
        } else {
            onError("Validation failed");
        }
    }
    
    // 抽象メソッド（実装クラスで実装）
    Object loadData();
    boolean validate(Object data);
    Object transform(Object data);
    void save(Object data);
    
    // フックメソッド（オプション）
    default void onSuccess() {
        IO.println("Processing completed successfully");
    }
    
    default void onError(String message) {
        System.err.println("Error: " + message);
    }
}
```

このパターンにより、データ処理の共通フローを1か所で定義し、具体的な処理内容は実装クラスに委ねられます。フックメソッド（`onSuccess`、`onError`）は、既定の表示で足りる実装クラスでは書かずに済み、後処理を変えたい実装クラスだけがオーバーライドします。

ただし、defaultメソッドには`final`を付けられません。
第5章で紹介したクラスの継承によるテンプレートメソッドパターンでは、処理の流れを決めるメソッドに`final`を付けて守りました。
一方、インターフェイス版の`process()`は、実装クラスがオーバーライドして流れを書き換えられます。
処理の順序を必ず守らせたいときは、第5章のようにクラスで書き、テンプレートメソッドに`final`を付けます。

### 多重継承問題の解決

演習の規模のプログラムで、ここで扱う衝突が起きることはまれです。
起きたとしてもコンパイラーがエラーで教えてくれるので、この節の規則は覚えなくてかまいません。

#### ダイヤモンド問題

複数のインターフェイスが同じdefaultメソッドを持つ場合、どちらを使うかの問題が発生します<span class="footnote">継承の関係を図に描くとひし形（diamond）になることから、この名前があります。第5章の脚注で触れたC++の「菱形継承問題」と同じものです。C++は仮想継承（virtual継承）というしくみで対処します。</span>。

<span class="listing-number">**サンプルコード7-8**　A.java</span>

```java
// ダイヤモンド継承の例
interface A {
    default void method() {
        IO.println("A");
    }
}

interface B extends A {
    @Override
    default void method() {
        IO.println("B");
    }
}

interface C extends A {
    @Override
    default void method() {
        IO.println("C");
    }
}

// ダイヤモンド問題：BとCの両方を継承
class D implements B, C {
    // オーバーライドしないと、どちらのmethod()を使うか決まらずコンパイルエラーになる
    // 解決策：明示的にオーバーライド
    @Override
    public void method() {
        // 特定のインターフェイスのメソッドを呼び出す
        B.super.method();  // Bのdefaultメソッドを使用
        // または
        // C.super.method();  // Cのdefaultメソッドを使用
        // または独自実装
    }
}
```

<div class="figure">

![defaultメソッドのダイヤモンド問題](images/diagrams/chapter07-diamond-problem.svg)

</div>

#### 継承の優先順位規則

同じ名前のメソッドが複数の場所にあるとき、Javaは3つの規則を順に当てはめて、どれを呼び出すかを決めます。
規則1は、クラスがつねに優先されるというものです。
実装クラスや親クラスにメソッドがあれば、インターフェイスのdefaultメソッドよりもそちらを使います。
規則2は、より具体的なインターフェイスが優先されるというものです。
インターフェイスどうしが継承関係にあれば、サブインターフェイスのメソッドを使います。
この2つの規則でも決まらない場合（規則3）は、コンパイルエラーになります。
このときは、実装クラスでメソッドを明示的にオーバーライドします。

<span class="listing-number">**サンプルコード7-9**　BaseClass.java</span>

```java
// 規則1：クラスが常に優先
class BaseClass {
    public void method() {
        IO.println("BaseClass");
    }
}

interface BaseInterface {
    default void method() {
        IO.println("BaseInterface");
    }
}

class Derived extends BaseClass implements BaseInterface {
    // BaseClassのmethod()が自動的に使われる（インターフェイスより優先）
}

// 規則2：より具体的なインターフェイスが優先
interface Parent {
    default void method() {
        IO.println("Parent");
    }
}

interface Child extends Parent {
    @Override
    default void method() {
        IO.println("Child");
    }
}

class Implementation implements Parent, Child {
    // Childのmethod()が自動的に使われる（より具体的）
}
```

### staticメソッドの活用

インターフェイスの`static`メソッドには、そのインターフェイスに関係する処理をまとめて置きます。
第9章で使う`List.of`（要素を並べてリストを作る）や、第11章で使う`Comparator.comparing`（並べ替えの比べ方を作る）も、インターフェイスのstaticメソッドです。

<span class="listing-number">**サンプルコード7-10**　JsonSerializable.java、JsonDemo.java</span>

```java
public interface JsonSerializable {
    String toJson();
    
    // 複数のオブジェクトをJSONの配列にまとめるユーティリティメソッド
    static String serializeAll(JsonSerializable[] items) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < items.length; i++) {
            if (i > 0) {
                sb.append(",");
            }
            sb.append(items[i].toJson());
        }
        sb.append("]");
        return sb.toString();
    }
    
    // ユーティリティメソッド
    static String escapeJson(String input) {
        return input.replace("\\", "\\\\")  // 先に「\」自身をエスケープする
                   .replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r");
    }
}

public class JsonDemo {
    public static void main(String[] args) {
        User[] users = { new User("Alice"), new User("Bob") };
        IO.println("Serialized users: "
                + JsonSerializable.serializeAll(users));

        User special = new User("Charlie \"The Boss\" Smith\nNew line");
        IO.println("Special user JSON: " + special.toJson());
    }
}
```

実行結果：

```
Serialized users: [{"name":"Alice"},{"name":"Bob"}]
Special user JSON: {"name":"Charlie \"The Boss\" Smith\nNew line"}
```

`User`クラス（全文に含めています）<span class="footnote">サンプルコード7-10の全文は`https://github.com/Nagatani/techbook-java-primer/tree/main/sample-code/chapter07/07-10/`にあります。</span>は、`toJson()`で`JsonSerializable.escapeJson()`を使って名前をエスケープしています。
インターフェイスのstaticメソッドは、このように`インターフェイス名.メソッド名()`の形で呼び出します。
インターフェイスのstaticメソッドは実装クラスに継承されないので、`User.escapeJson()`のように実装クラスの名前や、その変数からは呼び出せません。

この設計により、JSON<span class="footnote">JavaScript Object Notationの略で、`{"name": "田中"}`のように、データを名前と値の組で書き表す文字列の形式です。JavaScriptの書き方をもとにしていますが、言語を問わずデータのやり取りに使われます。</span>シリアライゼーション機能を実装するクラスは`toJson()`メソッドを実装するだけで、複数のオブジェクトをまとめる処理や文字列エスケープなどの便利な機能を利用できるようになります。

### 実践的な活用例：防御的プログラミング

`default`メソッドで、呼び出し側に`null`を渡さないようにはできます。
ただし、データそのものを守ることはできません。
その境目を次の例で確かめます。
例の`getSafeItems()`は、実装クラスの`getItems()`が`null`を返しても空のリストを返すので、呼び出し側は`null`を確かめずに済みます。

<span class="listing-number">**サンプルコード7-11**　DefensiveInterface.java</span>

```java
import java.util.ArrayList;
import java.util.List;

interface DefensiveInterface {
    List<String> getItems();
    
    // 防御的なdefaultメソッド：nullの代わりに空のリストを返し、
    // 内部のリストではなくコピーを渡す
    default List<String> getSafeItems() {
        List<String> items = getItems();
        return items != null ? new ArrayList<>(items)
                : new ArrayList<>();
    }
    
    // 要素がないときは、nullではなく引数の既定値を返す
    default String getFirstItemOrDefault(String defaultValue) {
        List<String> items = getSafeItems();
        return items.isEmpty() ? defaultValue : items.get(0);
    }
    
    // バリデーション付きメソッド：追加できないときはfalseを返す
    default boolean addItem(String item) {
        if (item == null || item.trim().isEmpty()) {
            return false;
        }
        List<String> items = getItems();
        if (items == null) {
            return false;  // リストを持たない実装には追加できない
        }
        items.add(item);
        return true;
    }
}
```

全文の`DefensiveDemo`<span class="footnote">サンプルコード7-11の全文は`https://github.com/Nagatani/techbook-java-primer/tree/main/sample-code/chapter07/07-11/`にあります。</span>は、`null`を返す実装と、リストを持つ実装（`addItem()`で空文字列を渡しても追加されない）の2つでこれらのメソッドを呼び出します。

実行結果：

```
=== nullを返す実装 ===
getSafeItems(): []
getFirstItemOrDefault(): (なし)

=== リストを持つ実装 ===
getSafeItems(): [Item 1, Item 2]
getFirstItemOrDefault(): Item 1
```

このパターンにより、実装クラスが`null`を返しても、`getSafeItems()`を通して受け取る呼び出し側は、空のリストかコピーを受け取るので安全に使えます。
ただし、`getItems()`もインターフェイスのメソッドなので`public`で、呼び出し側はそれを直接呼べます。
`addItem()`も、`getItems()`が内部の変更できるリストを返すことを前提にしています。
インターフェイスはフィールドを持てないので、defaultメソッドだけでは内部のリストを守り切れません。
データそのものを守るには、第6章で学んだように、クラスのなかでリストを`private`に持ち、防御的コピーをします。
`getFirstItemOrDefault()`は、要素がないときに`null`ではなく呼び出し側が指定した値を返すので、呼び出し側で`null`を確かめる処理が要りません。
値がないことをより明確に表す`Optional`というクラスもあり、第12章で学びます。

## 高度な設計パターン {.advanced}

Java 8のdefaultメソッドにより、インターフェイスを使った設計の幅が広がりました。
小さな機能を持つインターフェイスをいくつも実装してクラスに機能を足すMixinパターンや、標準ライブラリの`Comparable`インターフェイスのように1つの能力を最小限の抽象メソッドから組み立てるトレイトパターンがその例です。
使わないメソッドに依存させないようにインターフェイスを役割ごとに分けるインターフェイス分離原則（ISP）や、既存の実装クラスを壊さずにメソッドを足すバージョニングにも使えます。
詳しい説明とコード例は付録C「オブジェクト指向と言語機能の発展的な内容」の「高度な設計パターン」にあります<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/language-advanced/`</span>。

## Factoryパターン：オブジェクト生成の抽象化

### Factoryパターンとは

Factoryパターンは、オブジェクトの生成を専門に行うクラス（ファクトリ）を用意し、どのクラスのオブジェクトをどう作るかをそこにまとめるデザインパターン<span class="footnote">Factory Methodは第6章で触れたGoF本の23のパターンの1つですが、次に紹介するSimple Factoryは同書に含まれていません。標準ライブラリにあるファクトリの例は、付録E「ソフトウェア設計原則」で紹介しています。付録Eは`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/software-design-principles/`にあります。</span>です。使う側のコードは具体的なクラス名を書かずに、インターフェイスや抽象クラスの型でオブジェクトを受け取って使えます。

### Simple Factoryパターン

もっとも基本的なFactoryパターンの実装例を見てみましょう。
図形を表す共通の型は、サンプルコード7-1の抽象クラス`Shape`と区別するため、`Figure`という名前のインターフェイスにしています。
`CircleFigure`などの実装クラスは`Figure`を実装し、ファクトリの`FigureFactory`がこれらを生成します。
`createFigure`の引数の`double... params`は可変長引数という書き方で、呼び出す側は`double`の値をいくつでも並べて渡せ、メソッドのなかでは`double`の配列`params`として受け取ります。

<div class="figure">

![Simple Factoryパターンの構造](images/diagrams/chapter07-factory-pattern.svg)

</div>

<span class="listing-number">**サンプルコード7-12**　FigureFactory.java（3〜10、17〜20、68〜77、91〜96行目）、FactoryDemo.java</span>

```java
// 共通のインターフェイス
interface Figure {
    void draw();
    double getArea();
}

// 具体的な実装クラス
class CircleFigure implements Figure {
    // ...
    @Override
    public void draw() {
        IO.println("○ 半径 " + radius + " の円を描画");
    }
    // ...
// ファクトリクラス
public class FigureFactory {
    public static Figure createFigure(String type, double... params) {
        switch (type.toLowerCase()) {
            case "circle":
                if (params.length != 1) {
                    throw new IllegalArgumentException(
                            "円には半径が必要です");
                }
                return new CircleFigure(params[0]);
                // ...
            default:
                throw new IllegalArgumentException("不明な図形タイプ: "
                        + type);
        }
    }
}

public class FactoryDemo {
    public static void main(String[] args) {
        // ファクトリを使って図形を生成
        Figure circle = FigureFactory.createFigure("circle", 5.0);
        Figure rectangle =
                FigureFactory.createFigure("rectangle", 4.0, 6.0);
        Figure triangle =
                FigureFactory.createFigure("triangle", 3.0, 4.0);
        
        // 具体的なクラスを知らなくても使える
        Figure[] figures = { circle, rectangle, triangle };
        
        for (Figure figure : figures) {
            figure.draw();
            IO.println("面積: " + figure.getArea());
            IO.println();
        }
    }
}
```

### Factory Methodパターン

より高度なFactoryパターンとして、Factory Methodパターンがあります。このパターンでは、親クラスがオブジェクトを生成するメソッドを定め、どのクラスのインスタンスを作るかはサブクラスが決めます。
名前は似ていますが、第3章で学んだファクトリメソッド（オブジェクトを作って返す`static`メソッド）とは別のものです。

<div class="figure">

![Factory Methodパターンの構造](images/diagrams/chapter07-factory-method.svg)

</div>

<span class="listing-number">**サンプルコード7-13**　DocumentFactory.java（1〜20、30〜41行目）</span>

```java
// ファクトリの抽象クラス
abstract class DocumentFactory {
    // Factory Method - サブクラスで実装
    public abstract Document createDocument();
    
    // テンプレートメソッド
    public Document newDocument() {
        Document doc = createDocument();
        doc.open();
        return doc;
    }
}

// 具体的なファクトリ
class WordDocumentFactory extends DocumentFactory {
    @Override
    public Document createDocument() {
        return new WordDocument();
    }
}
// ...
interface Document {
    void open();
    void save();
    void close();
}

// 具体的なドキュメント実装
class WordDocument implements Document {
    @Override
    public void open() {
        IO.println("Word文書を開いています...");
    }
```

### Factoryパターンの利点

Factoryパターンを使うと、クライアントコード（オブジェクトを利用する側のコード）は具体的なクラスに依存しなくなり、両者の結合度が下がります。
そのため、新しい型を追加しても、既存のクライアントコードには手を入れずに済みます。
また、オブジェクト生成の詳細をファクトリ内に隠せるので、生成の手順が複雑でも、利用する側はそれを意識しなくてよくなります。
さらに、オブジェクトを生成する方法がファクトリに集まるため、プログラム全体で生成のしかたを統一できます。

Javaで実際にデータベースへ接続するときに使う標準ライブラリのJDBC（Java Database Connectivity）でも、`DriverManager.getConnection()`が、接続先のURLに合った接続のオブジェクトを返すファクトリとして働きます。
JDBCは第24章「データベースプログラミング」で学びます。

ファクトリを使うのは、`new`する型を、入力された文字列や設定ファイルで切り替えるときです。
作るのに検証や組み立てが要るときも、その手順をファクトリに集めます。
種類が1つしかなく、`new`するだけで作れるなら、ファクトリを作る必要はありません。

インターフェイスのdefaultメソッドがコンパイラーとJVMでどう扱われ、同じメソッドが複数の場所にあるときにどれが呼ばれるのかは、付録I「インターフェイスの進化」で観察しています<span class="footnote">`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/interface-evolution/`</span>。

## よくあるエラーと対処法

抽象クラスとインターフェイスは、実装すべきメソッドの約束を定めるしくみです。そのため、約束を満たしていないことによるコンパイルエラーが中心になります。本章の内容に関連して出会いやすいエラーは次のとおりです。

- 抽象クラスのインスタンス化
    + 抽象クラスは`new`で直接インスタンス化できない
- 抽象メソッドやインターフェイスのメソッドの実装忘れ
    + すべての抽象メソッドを実装しないと、そのクラスも抽象クラスにしなければならない
- 多重継承とダイヤモンド問題
    + 複数のインターフェイスが同じシグネチャのdefaultメソッドを持つ場合、実装クラスでオーバーライドして解決する
- defaultメソッドとstaticメソッドの混同
    + インターフェイスのstaticメソッドは継承されないため、インターフェイス名を付けて呼び出す
- 抽象クラスとインターフェイスの使い分けの誤り
    + 状態を共有するなら抽象クラス、振る舞いの約束だけならインターフェイスを選ぶ
- `@Override`の省略
    + メソッド名や引数の誤りに気づけなくなる。オーバーライドするメソッドには必ず付ける

誤ったコードと修正したコード（コンパイルできる全文を含む）、トラブルシューティングの進め方は、GitHubリポジトリにまとめています。<br>
`https://github.com/Nagatani/techbook-java-primer/blob/main/appendix/common-errors/chapters/chapter07.md`

## まとめ

抽象クラスとインターフェイスは、どちらも「何ができるか」を先に決め、中身を子クラスや実装クラスに任せるしくみです。
どちらにするか迷ったら、まずインターフェイスで考えます。
1つのクラスは複数のインターフェイスを実装できるので、あとから別の親クラスを継承したくなっても困りません。
複数のクラスに共通のフィールドや処理を持たせたくなったら、抽象クラスにします。
処理の順序を子クラスに変えさせたくないときは、抽象クラスでその手順のメソッドを`final`にします。

この章でいちばん持ち帰ってほしいのは、型を「何ができるか」で決めておくと、使う側のコードが具体的なクラスを知らずに済むということです。
基礎課題で、従業員と請求書を区別せずに`Payable`型の配列で支払い金額を合計できるのは、そのためです。

次の第8章では、決まった値だけを取る型（enum）やデータを運ぶための型（Record）のように、目的に合わせたクラスの書き方を見ていきます。

## 章末演習

### 演習課題へのアクセス
本章の演習課題は、GitHubリポジトリで提供されています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/exercises/chapter07/`

### 課題の概要

1. 基礎課題
    + 抽象クラスShapeを継承して、円と長方形の面積を求める
    + 継承の関係にない従業員と請求書のクラスにPayableインターフェイスを実装し、Payable型の配列で支払い金額を合計する
    + 飛ぶ・泳ぐ・歩くという行動や、通知とログの機能をインターフェイスに分けて組み合わせる
2. 発展課題
    + 抽象クラスで成績の付け方を切り替える
    + レンタルと販売をインターフェイスに分け、商品ごとに組み合わせる
3. チャレンジ課題
    + 抽象クラスとインターフェイスを組み合わせて、コンビニのレジを作る

詳細な課題内容と実装のヒントは、GitHubリポジトリの各課題フォルダー内のREADME.mdを参照してください<span class="footnote">各課題フォルダーは`https://github.com/Nagatani/techbook-java-primer/tree/main/exercises/chapter07/`の下の`basic/`・`advanced/`・`challenge/`です。</span>。

### 次のステップ

基礎課題が完了したら、第8章「Javaの特殊なクラス形式」に進みましょう。
