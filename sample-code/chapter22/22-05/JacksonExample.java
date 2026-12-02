import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;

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
