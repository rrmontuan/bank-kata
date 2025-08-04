import { TransactionRepository } from "../../application/repository/TransactionRepository";
import { Transaction } from "../../domain/entity/Transaction";

export class InMemoryTransactionRepository implements TransactionRepository {
  private transactions: Transaction[] = [];

  async save(transaction: Transaction): Promise<void> {
    this.transactions.push(transaction);
  }

  async findAllByAccountId(accountId: string): Promise<Transaction[]> {
    return this.transactions.filter(
      transaction => transaction.getAccountId() === accountId
    );
  }
}
