# 第21章 ユニットテストと品質保証 - 演習課題

## 章の概要

この章では、テスト駆動開発（TDD）の手法とJUnit 5を使用した効果的なテスト作成について学習します。単体テストから統合テスト、モックの活用まで、品質の高いソフトウェア開発に必要なテスト技術を習得します。

## 学習目標

- テスト駆動開発（TDD）の概念と手法を理解する
- JUnit 5の機能を効果的に活用できる
- モックオブジェクトを使用したテストができる
- パラメーター化テストによる効率的なテストが書ける
- テストスイートによる体系的なテスト管理ができる

## 課題構成

### basic/
JUnit 5の基本とTDD、モックを練習する課題です。このフォルダーのJavaファイルは、テストや実装を書き足して完成させる雛形です。

- **課題1: JUnitの基本**（`JUnitBasics.java`） - できあがっている`SimpleCalculator`のテストを書く
- **課題2: テスト駆動開発で作る計算機**（`TestDrivenCalculator.java`） - テストを先に書きながら、メソッドをつなげて呼べる計算機を作る
- **課題3: モックを使ったテスト** - Mockitoで依存する相手を差し替える（解答例`solutions/MockExample.java`を読んで書く）

### advanced/
TDDのサイクルと、境界値・パラメーター化テストを練習する課題です。
このフォルダーのJavaファイルは解答例です。

- **課題1: 買い物かごをTDDで作る**（`task1-shopping-cart/`） - テストを1つずつ足しながら、割引付きの買い物かごを作る
- **課題2: 成績の評価を境界値とパラメーター化テストで確かめる**（`task2-grade-evaluator/`） - `@ParameterizedTest`と`@CsvSource`で評価の境目を確かめる

### challenge/
DIとテストダブルを使って、依存を持つクラスをテストする課題です。
このフォルダーのJavaファイルは解答例です。

- **課題1: 図書館の貸出サービスとそのテスト** - 保存先・お知らせ・今日の日付をインターフェイスにして差し替え、手書きのテストダブルとMockitoの両方でテストする

### solutions/
基礎課題の解答例と、発展的な参考の例です。

- **SimpleCalculator.java**・**SimpleCalculatorTest.java** - 課題1の解答例（`SimpleCalculator`は`basic/JUnitBasics.java`と同じ）
- **TestDrivenCalculator.java**・**TestDrivenCalculatorTest.java** - 課題2の解答例
- **MockExample.java** - 課題3の解答例（Mockito）
- **ParameterizedTestExamples.java** - `@ParameterizedTest`でデータを変えながら同じテストを繰り返す例（本文では扱わない機能）
- **TestSuite.java** - `@Suite`で複数のテストクラスをまとめて動かす例（本文では扱わない機能）

## 課題の進め方

### 1. テストの基礎から開始
```bash
# JUnit 5の基本機能を理解
cd basic/
# JUnitBasics.java の SimpleCalculator のテストから始める
```

### 2. TDDサイクルの実践
```bash
# Red-Green-Refactorサイクルを体験
cd advanced/
# 実際にTDDでコードを作成してみる
```

### 3. 高度なテスト技法の習得
```bash
# DIとテストダブル（モック）を活用
cd challenge/
# 依存を差し替えてテストする設計を実践
```

## TDDサイクル

### 1. Red（失敗するテストを書く）
```java
@Test
void testAddition() {
    Calculator calc = new Calculator();
    // まだ実装されていないメソッドをテスト
    assertEquals(5, calc.add(2, 3));
}
```

### 2. Green（テストを通す最小実装）
```java
public class Calculator {
    public int add(int a, int b) {
        return 5; // とりあえずテストを通すだけ
    }
}
```

### 3. Refactor（コードを改善）
```java
public class Calculator {
    public int add(int a, int b) {
        return a + b; // 適切な実装に改善
    }
}
```

## JUnit 5の主要機能

### 基本的なアノテーション
```java
@Test                    // テストメソッド
@BeforeEach             // 各テスト前に実行
@AfterEach              // 各テスト後に実行
@BeforeAll              // クラス実行前に1回実行
@AfterAll               // クラス実行後に1回実行
@DisplayName("テスト名")  // テストの表示名
@Disabled               // テストを無効化
```

### アサーション
```java
// 基本的なアサーション
assertEquals(expected, actual);
assertNotEquals(unexpected, actual);
assertTrue(condition);
assertFalse(condition);
assertNull(object);
assertNotNull(object);

// 例外のアサーション
assertThrows(IllegalArgumentException.class, () -> {
    someMethod();
});

// 複数条件のアサーション
assertAll(
    () -> assertEquals(expected1, actual1),
    () -> assertEquals(expected2, actual2)
);
```

### パラメーター化テスト
```java
@ParameterizedTest
@ValueSource(ints = {1, 2, 3, 4, 5})
void testIsPositive(int number) {
    assertTrue(number > 0);
}

@ParameterizedTest
@CsvSource({
    "1, 1, 2",
    "2, 3, 5",
    "3, 5, 8"
})
void testAddition(int a, int b, int expected) {
    assertEquals(expected, calculator.add(a, b));
}
```

## モックオブジェクトの活用

### Mockitoの基本使用法
```java
@ExtendWith(MockitoExtension.class)
class ServiceTest {
    
    @Mock
    private Repository repository;
    
    @InjectMocks
    private Service service;
    
    @Test
    void testServiceMethod() {
        // モックの振る舞いを定義
        when(repository.findById(1)).thenReturn(userData);
        
        // テスト実行
        User result = service.getUser(1);
        
        // 検証
        assertEquals(expectedUser, result);
        verify(repository).findById(1);
    }
}
```

### スタブとモックの違い
```java
// スタブ: 決まった値を返す
when(service.getData()).thenReturn(testData);

// モック: 呼び出しを検証
verify(service).saveData(any());
verify(service, times(2)).processData();
verify(service, never()).deleteData();
```

## テストの分類と戦略

### テストピラミッド
```
    /\
   /  \     E2E Tests (少数)
  /    \
 /      \   Integration Tests (中程度)
/        \
----------  Unit Tests (大多数)
```

### テストの種類
- **単体テスト (Unit Test)** - 個別のクラス・メソッドのテスト
- **統合テスト (Integration Test)** - コンポーネント間の連携テスト
- **システムテスト (System Test)** - システム全体の動作テスト
- **受入テスト (Acceptance Test)** - ユーザー要件の確認テスト

## テストスイートの設計

### タグによる分類
```java
@Tag("fast")      // 高速テスト
@Tag("slow")      // 時間のかかるテスト
@Tag("integration") // 統合テスト
@Tag("unit")      // 単体テスト
```

### 条件付きテスト実行
```java
@EnabledOnOs(OS.WINDOWS)        // Windows でのみ実行
@EnabledOnJre(JRE.JAVA_11)      // Java 11 でのみ実行
@EnabledIfSystemProperty(       // システムプロパティ条件
    named = "os.arch", 
    matches = ".*64.*"
)
```

## テスト設計のベストプラクティス

### 1. FIRST原則
- **Fast** - 高速に実行される
- **Independent** - 他のテストに依存しない
- **Repeatable** - 繰り返し実行可能
- **Self-Validating** - 成功/失敗が明確
- **Timely** - 適切なタイミングで作成

### 2. AAA パターン
```java
@Test
void testCalculation() {
    // Arrange（準備）
    Calculator calculator = new Calculator();
    int a = 5, b = 3;
    
    // Act（実行）
    int result = calculator.add(a, b);
    
    // Assert（検証）
    assertEquals(8, result);
}
```

### 3. 適切なテスト名
```java
// 悪い例
@Test
void test1() { }

// 良い例
@Test
@DisplayName("正の数を加算した場合、正しい合計が返される")
void shouldReturnCorrectSumWhenAddingPositiveNumbers() { }
```

## 開発環境とツール

### 必要な依存関係

Java 25で動作を確認した版です（Mockito 4系とJaCoCo 0.8.13以前はJava 25に対応していません）。
```xml
<!-- pom.xml (Maven) -->
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.14.4</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.mockito</groupId>
    <artifactId>mockito-junit-jupiter</artifactId>
    <version>5.24.0</version>
    <scope>test</scope>
</dependency>
<!-- TestSuite.java（@Suite）を使う場合 -->
<dependency>
    <groupId>org.junit.platform</groupId>
    <artifactId>junit-platform-suite</artifactId>
    <version>1.14.4</version>
    <scope>test</scope>
</dependency>
```

### IDEでの実行
```bash
# Maven でテスト実行
mvn test

# Gradle でテスト実行
gradle test

# 特定のテストクラスのみ実行
mvn test -Dtest=CalculatorTest

# タグ別実行
mvn test -Dgroups=fast
```

## テストカバレッジ

### カバレッジの種類
- **行カバレッジ** - 実行された行の割合
- **分岐カバレッジ** - 実行された分岐の割合
- **条件カバレッジ** - 実行された条件の割合

### JaCoCo の活用
```xml
<plugin>
    <groupId>org.jacoco</groupId>
    <artifactId>jacoco-maven-plugin</artifactId>
    <version>0.8.16</version>
</plugin>
```

## ○ 評価基準

### 基本レベル (60-70点)
- [ ] 基本的な単体テストが書ける
- [ ] JUnit 5のアノテーションが使用できる
- [ ] アサーションが適切に使用できる

### 応用レベル (70-85点)
- [ ] TDDサイクルが実践できる
- [ ] パラメーター化テストが活用できる
- [ ] 例外処理のテストが書ける
- [ ] テストの可読性と保守性が考慮されている

### 発展レベル (85-100点)
- [ ] モックオブジェクトが効果的に活用されている
- [ ] テストスイートが体系的に設計されている
- [ ] パフォーマンステストが実装されている
- [ ] CI/CD での活用が考慮されている

## 実務での応用

### 継続的インテグレーション
```yaml
# GitHub Actions の例
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: mvn test
```

### 品質管理
- **コードレビュー** でのテスト確認
- **品質ゲート** でのカバレッジ基準
- **リグレッションテスト** での変更影響確認



**ヒント**: TDDは最初は時間がかかるように感じますが、バグの早期発見とコード品質の向上により、長期的には開発効率が向上します。小さなステップで確実に進めることが重要です。

## この課題での生成AIの使い方

- 基礎課題はコードを生成させずに手で書き、発展課題は書いたあとのレビューにだけ使い、チャレンジ課題は生成してもよいがやりとりと採否の理由を残す（[演習全体のREADME](../README.md#生成aiの使い方)）
- 生成されたコードを読むときは、テストが実装をなぞるだけになっていないか、境界の値や失敗する場合を確かめているか、生成されたテストが本当に失敗しうるかを、実装をわざと壊して確かめる
