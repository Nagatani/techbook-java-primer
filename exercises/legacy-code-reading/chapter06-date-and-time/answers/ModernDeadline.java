import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

/** LegacyDeadlineをjava.timeで書き換えた例（追加課題の解答例） */
public class ModernDeadline {
    // DateTimeFormatterは不変なので、複数のスレッドで共有してよい
    private static final DateTimeFormatter FORMAT = DateTimeFormatter.ofPattern("uuuu/MM/dd");

    public static void main(String[] args) {
        LocalDate start = LocalDate.parse("2026/04/01", FORMAT);
        LocalDate deadline = start.plusDays(14);
        IO.println("開始: " + start.format(FORMAT));
        IO.println("締め切り: " + deadline.format(FORMAT));

        // 月は1から数える
        LocalDate mayFirst = LocalDate.of(2026, 5, 1);
        IO.println("5月1日: " + mayFirst.format(FORMAT));

        // LocalDateは不変なので、plusDaysは新しいオブジェクトを返し、元の値は変わらない
        LocalDate day = LocalDate.parse("2026/04/10", FORMAT);
        Event briefing = new Event("説明会", day);
        LocalDate nextDay = day.plusDays(1);
        IO.println("翌日の予定: " + nextDay.format(FORMAT));
        IO.println(briefing.name() + ": " + briefing.date().format(FORMAT));
    }

    // 中身が不変のLocalDateなので、防御的コピーは要らない
    record Event(String name, LocalDate date) {}
}
