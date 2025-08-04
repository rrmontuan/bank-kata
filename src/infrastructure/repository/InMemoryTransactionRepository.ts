import { Transaction } from "../../domain/entity/Transaction";

export class InMemoryTransactionRepository {
  private transactions: Transaction[] = [];

  async save(transaction: Transaction): Promise<void> {
    this.transactions.push(transaction);
  }

  async getAllByAccountId(accountId: string): Promise<Transaction[]> {
    return this.transactions.filter(
      transaction => transaction.getAccountId() === accountId
    );
  }
}
