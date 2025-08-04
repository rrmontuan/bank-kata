import { StatementPrinter } from "./application/service/StatementPrinter";
import { CreateAccount } from "./application/usecase/CreateAccount";
import { Deposit } from "./application/usecase/Deposit";
import { PrintStatement } from "./application/usecase/PrintStatement";
import { Withdraw } from "./application/usecase/Withdraw";
import { ConsolePrinter } from "./infrastructure/output/ConsolePrinter";
import { InMemoryAccountRepository } from "./infrastructure/repository/InMemoryAccountRepository";
import { InMemoryTransactionRepository } from "./infrastructure/repository/InMemoryTransactionRepository";

const accountRepository = new InMemoryAccountRepository()
const transactionRepository = new InMemoryTransactionRepository()

const createAccount = new CreateAccount(accountRepository);
const deposit = new Deposit(accountRepository, transactionRepository);
const withdraw = new Withdraw(accountRepository, transactionRepository);

const printer = new ConsolePrinter()
const statementPrinter = new StatementPrinter(printer)
const printStatement = new PrintStatement(accountRepository, transactionRepository, statementPrinter);

async function main() {
  const account = await createAccount.execute({ holder: "Jamos Bond" });
  await deposit.execute({ accountId: account.id, amount: 1000 });
  await deposit.execute({ accountId: account.id, amount: 2000 });
  await withdraw.execute({ accountId: account.id, amount: 500 });

  await printStatement.execute({ accountId: account.id });
}

main()
