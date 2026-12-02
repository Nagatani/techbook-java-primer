import java.util.Enumeration;
import java.util.Hashtable;
import java.util.Vector;

/**
 * 古いコードを読む練習の教材（第9・10章のあと）
 *
 * Java 5（ジェネリクス）より前によく書かれた、VectorとHashtableで成績を集計するコード。
 * 誤りを含んだまま残しているので、自分のコードに写さないこと。
 */
public class LegacyGradeBook {
    public static void main(String[] args) {
        Vector names = new Vector();
        names.addElement("佐藤");
        names.addElement("鈴木");
        names.addElement("高橋");

        Hashtable scores = new Hashtable();
        scores.put("佐藤", Integer.valueOf(80));
        scores.put("鈴木", Integer.valueOf(65));
        scores.put("高橋", "90");

        int total = 0;
        Enumeration e = names.elements();
        while (e.hasMoreElements()) {
            String name = (String) e.nextElement();
            Object score = scores.get(name);
            if (score instanceof Integer) {
                total += ((Integer) score).intValue();
            } else {
                IO.println(name + "の点数を読めません: " + score);
            }
        }
        IO.println("合計: " + total);

        try {
            scores.put("田中", null);
        } catch (NullPointerException ex) {
            IO.println("まだ点数のない田中さんを登録できません");
        }
    }
}
