import { Account } from "../../domain/entity/Account"
import { Transaction } from "../../domain/entity/Transaction"
import { InMemoryAccountRepository } from "../../infrastructure/repository/InMemoryAccountRepository"
import { InMemoryTransactionRepository } from "../../infrastructure/repository/InMemoryTransactionRepository"
import { Withdraw } from "./Withdraw"

const systemTime = new Date(2025, 1, 1)

beforeAll(() => {
  jest.useFakeTimers()
  jest.setSystemTime(systemTime)
})

describe('Withdraw', () => {
  describe('when the account exists', () => {
    it('should withdraw money from the account', async () => {
      const accountRepository = new InMemoryAccountRepository()
      const transactionRepository = new InMemoryTransactionRepository()

      const account = Account.restore('123', 'John Doe')
      jest.spyOn(accountRepository, 'findById').mockResolvedValue(account)
      const withdrawTransactionSpy = jest.spyOn(transactionRepository, 'save')

      const deposit = new Withdraw(accountRepository, transactionRepository)
      await deposit.execute({ accountId: '123', amount: 100 })

      const transaction = new Transaction(account.getId(), -100, systemTime)

      expect(withdrawTransactionSpy).toHaveBeenCalledWith(transaction)
    })
  })

  describe('when the account does not exists', () => {
    it('throws an error', () => {
      const accountRepository = new InMemoryAccountRepository()
      const transactionRepository = new InMemoryTransactionRepository()

      jest.spyOn(accountRepository, 'findById').mockResolvedValue(null)

      const deposit = new Withdraw(accountRepository, transactionRepository)

      expect(async () => await deposit.execute({ accountId: '123', amount: 100 })).rejects.toThrow('Account not found')
    })
  })
})
