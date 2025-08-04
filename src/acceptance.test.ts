import { CreateAccount } from "./application/usecase/CreateAccount";
import { Deposit } from "./application/usecase/Deposit";
import { PrintStatement } from "./application/usecase/PrintStatement";
import { Withdraw } from "./application/usecase/Withdraw";
import { ConsoleTerminal } from "./infrastructure/output/ConsoleTerminal";
import { InMemoryAccountRepository } from "./infrastructure/repository/InMemoryAccountRepository";
import { InMemoryTransactionRepository } from "./infrastructure/repository/InMemoryTransactionRepository";

const accountRepository = new InMemoryAccountRepository()
const transactionRepository = new InMemoryTransactionRepository()
const createAccount = new CreateAccount(accountRepository);
const deposit = new Deposit(accountRepository, transactionRepository);
const withdraw = new Withdraw(accountRepository, transactionRepository);
const printStatement = new PrintStatement();

describe("Acceptance Test", () => {
  it("should create an account, perform transactions and print a statement containing all transactions", async () => {
    const account = await createAccount.execute({ holder: "John Doe" });
    await deposit.execute({ accountId: account.id, amount: 1000 });
    await deposit.execute({ accountId: account.id, amount: 2000 });
    await withdraw.execute({ accountId: account.id, amount: 500 });

    const console = new ConsoleTerminal();
    const printLineSpy = jest.spyOn(console, "printLine");

    await printStatement.execute({ accountId: account.id });

    expect(printLineSpy).toHaveBeenNthCalledWith(1, "Date || Amount || Balance");
    expect(printLineSpy).toHaveBeenNthCalledWith(2, "14/01/2012 || -500 || 2500");
    expect(printLineSpy).toHaveBeenNthCalledWith(3, "13/01/2012 || 2000 || 3000");
    expect(printLineSpy).toHaveBeenNthCalledWith(4, "10/01/2012 || 1000 || 1000");
  });
});
