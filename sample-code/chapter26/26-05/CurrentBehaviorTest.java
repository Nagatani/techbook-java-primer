// 初版のStudentServiceの今の振る舞いを、書き換える前にテストで固定する
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.nio.file.Path;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class CurrentBehaviorTest {
    // テストごとに空のフォルダーを作り、終わったら消す
    @TempDir
    Path dir;
    private String dbUrl;
    private StudentService service;

    @BeforeEach
    void setUp() throws Exception {
        dbUrl = "jdbc:sqlite:" + dir.resolve("test.db");
        service = new StudentService(dbUrl);
        service.registerStudent(
                new GradeableStudent("S001", "山田太郎", 20, "工学部"));
    }

    @AfterEach
    void tearDown() {
        service.shutdown();
    }

    // 記録した成績は、サービスを作り直しても残っている
    @Test
    void gradeSurvivesRestart() throws Exception {
        service.updateGrade("S001", "線形代数", 3.0);
        service.shutdown();
        service = new StudentService(dbUrl);
        assertEquals(3.0, service.getStudent("S001")
                .getGrades().get("線形代数"));
    }

    // 削除した学生は見つからない
    @Test
    void deletedStudentIsNotFound() throws Exception {
        service.deleteStudent("S001");
        assertThrows(StudentNotFoundException.class,
                () -> service.getStudent("S001"));
    }

    // 今のGPAは単位数を考えない単純な平均（改善版で変える振る舞い）
    @Test
    void gpaIsSimpleAverageToday() throws Exception {
        service.updateGrade("S001", "プログラミング演習", 4.0);
        service.updateGrade("S001", "線形代数", 3.0);
        assertEquals(3.5, service.getStudent("S001").calculateGPA(),
                1e-9);
    }
}
