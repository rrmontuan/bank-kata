import { Transaction } from "../../domain/entity/Transaction";

export interface TransactionRepository {
  save(transaction: Transaction): Promise<void>
  findAllByAccountId(accountId: string): Promise<Transaction[]>
}
