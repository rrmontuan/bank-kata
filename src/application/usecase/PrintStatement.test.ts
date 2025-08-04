import { Account } from "../../domain/entity/Account"
import { Transaction } from "../../domain/entity/Transaction"
import { ConsolePrinter } from "../../infrastructure/output/ConsolePrinter"
import { InMemoryAccountRepository } from "../../infrastructure/repository/InMemoryAccountRepository"
import { InMemoryTransactionRepository } from "../../infrastructure/repository/InMemoryTransactionRepository"
import { StatementPrinter } from "../service/StatementPrinter"
import { PrintStatement } from "./PrintStatement"

describe('PrintStatement', () => {
  describe('when the account exists', () => {
    it('should print the statement', async () => {
      const account = Account.restore('123', 'John Doe')

      const accountRepository = new InMemoryAccountRepository()
      jest.spyOn(accountRepository, 'findById').mockResolvedValue(account)

      const transactions = [
        new Transaction(account.getId(), 100, new Date()),
        new Transaction(account.getId(), -50, new Date()),
      ]

      const transactionRepository = new InMemoryTransactionRepository()
      jest.spyOn(transactionRepository, 'findAllByAccountId').mockResolvedValue(transactions)

      const printer = new ConsolePrinter()
      const statementPrinter = new StatementPrinter(printer)
      const printSpy = jest.spyOn(statementPrinter, 'print')

      const printStatement = new PrintStatement(accountRepository, transactionRepository, statementPrinter)
      await printStatement.execute({ accountId: '123' })

      expect(printSpy).toHaveBeenCalledWith(transactions)
    })
  })

  describe('when the account does not exist', () => {
    it('should throw an error', async () => {
      const accountRepository = new InMemoryAccountRepository()
      jest.spyOn(accountRepository, 'findById').mockResolvedValue(null)

      const transactionRepository = new InMemoryTransactionRepository()

      const printer = new ConsolePrinter()
      const statementPrinter = new StatementPrinter(printer)

      const printStatement = new PrintStatement(accountRepository, transactionRepository, statementPrinter)

      expect(async () => await printStatement.execute({ accountId: '123' })).rejects.toThrow('Account not found')
    })
  })
})