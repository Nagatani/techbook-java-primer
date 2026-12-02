import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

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
