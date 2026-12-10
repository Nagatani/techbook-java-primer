import java.math.BigDecimal;
import java.util.logging.Level;
import java.util.logging.Logger;

// 付録の抜粋では省略しているmainメソッド（送金処理を試す）
// 例外を最後に受け止める層なので、ログはここで1回だけ書く
public class TransferDemo {
    private static final Logger logger =
        Logger.getLogger(TransferDemo.class.getName());

    public static void main(String[] args) {
        InMemoryAccountRepository accounts = new InMemoryAccountRepository();
        accounts.add(new Account("A001", new BigDecimal("10000"), false));
        accounts.add(new Account("A002", new BigDecimal("5000"), false));
        TransferService service =
            new TransferService(accounts, new InMemoryTransactionRepository());

        tryTransfer(service, "A001", "A002", new BigDecimal("3000"));
        tryTransfer(service, "A001", "A002", new BigDecimal("50000"));
        tryTransfer(service, "A001", "A999", new BigDecimal("1000"));
    }

    private static void tryTransfer(TransferService service, String from,
                                    String to, BigDecimal amount) {
        try {
            TransferResult result = service.transfer(from, to, amount);
            IO.println("送金元の残高: " + result.fromBalance()
                + "、送金先の残高: " + result.toBalance());
        } catch (BusinessException e) {
            // 利用者が直せる誤り：WARNINGで記録し、利用者には理由を伝える
            logger.log(Level.WARNING, "送金処理でビジネスエラー: "
                    + e.getMessage());
            IO.println("[" + e.getErrorCode() + "] " + e.getMessage());
        } catch (RuntimeException e) {
            // 予期しない誤り：原因ごとSEVEREで記録し、利用者には短く伝える
            logger.log(Level.SEVERE,
                    "送金処理中に予期せぬエラーが発生しました", e);
            IO.println("システムエラーが発生しました");
        }
        IO.println();
    }
}
