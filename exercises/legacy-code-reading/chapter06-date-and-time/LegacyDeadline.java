import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

/**
 * 古いコードを読む練習の教材（第6章のあと）
 *
 * Java 8より前によく書かれた、java.util.DateとCalendarで日付を扱うコード。
 * 誤りを含んだまま残しているので、自分のコードに写さないこと。
 */
public class LegacyDeadline {
    private static final SimpleDateFormat FORMAT = new SimpleDateFormat("yyyy/MM/dd");

    public static void main(String[] args) throws ParseException {
        // 申し込みの開始日から14日後を締め切りにする
        Date start = FORMAT.parse("2026/04/01");
        Date deadline = addDays(start, 14);
        IO.println("開始: " + FORMAT.format(start));
        IO.println("締め切り: " + FORMAT.format(deadline));

        // 5月1日を作る
        Calendar cal = Calendar.getInstance();
        cal.clear();
        cal.set(2026, 5, 1);
        IO.println("5月1日のつもり: " + FORMAT.format(cal.getTime()));

        // 説明会を登録したあとで、別の予定のために同じDateを1日ずらす
        Date day = FORMAT.parse("2026/04/10");
        Event briefing = new Event("説明会", day);
        day.setTime(day.getTime() + 24L * 60 * 60 * 1000);
        IO.println("翌日の予定: " + FORMAT.format(day));
        IO.println(briefing.getName() + ": " + FORMAT.format(briefing.getDate()));
    }

    static Date addDays(Date date, int days) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.DATE, days);
        return cal.getTime();
    }

    static class Event {
        private final String name;
        private final Date date;

        Event(String name, Date date) {
            this.name = name;
            this.date = date;
        }

        String getName() {
            return name;
        }

        Date getDate() {
            return date;
        }
    }
}
