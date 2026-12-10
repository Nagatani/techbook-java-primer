import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** LegacyGradeBookをジェネリクスとArrayList・HashMapの書き方にした例（追加課題の解答例） */
public class ModernGradeBook {
    public static void main(String[] args) {
        List<String> names = List.of("佐藤", "鈴木", "高橋");

        Map<String, Integer> scores = new HashMap<>();
        scores.put("佐藤", 80);
        scores.put("鈴木", 65);
        // scores.put("高橋", "90"); と書くと、コンパイルエラーになる
        scores.put("高橋", 90);

        int total = 0;
        for (String name : names) {
            total += scores.get(name);
        }
        IO.println("合計: " + total);

        // HashMapは値にnullを入れられる。ただし「点数がない」ことは、入れないことで表すほうが扱いやすい
        scores.put("田中", null);
        IO.println("田中さんの点数: " + scores.get("田中"));
    }
}
