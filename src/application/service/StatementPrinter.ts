import { Transaction } from "../../domain/entity/Transaction";
import { Printer } from "../output/Printer";

export class StatementPrinter {
  constructor(private readonly printer: Printer) {}

  print(transactions: Transaction[]) {
    this.printer.printLine("Date || Amount || Balance");

    let balance = 0;
    transactions
      .map((transaction) => {
        balance += transaction.getAmount()
        return this.transactionLine(transaction, balance);
      })
      .reverse()
      .forEach(statementLine => this.printer.printLine(statementLine));
  }

  private transactionLine(transaction: Transaction, balance: number) {
    return `${transaction
      .getCreatedAt()
      .toLocaleDateString()} || ${transaction.getAmount()} || ${balance}`;
  }
}
