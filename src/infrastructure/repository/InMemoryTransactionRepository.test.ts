import { Account } from "../../domain/entity/Account";
import { Transaction } from "../../domain/entity/Transaction";
import { InMemoryTransactionRepository } from "./InMemoryTransactionRepository";

describe('InMemoryTransactionRepository', () => {
  it('should persist and retrieve transactions', async () => {
    const repository = new InMemoryTransactionRepository()

    const account = Account.restore('123', 'John Doe')
    const transaction = new Transaction(account.getId(), 100)
    await repository.save(transaction)

    const retrievedTransactions = await repository.findAllByAccountId('123')
    expect(retrievedTransactions).toEqual([transaction])
  })

  it('should return an empty list if there are no transactions', async () => {
    const repository = new InMemoryTransactionRepository()
    const retrievedTransactions = await repository.findAllByAccountId('123')
    expect(retrievedTransactions).toEqual([])
  })
})
