import { Transaction } from "../../domain/entity/Transaction"
import { ConsolePrinter } from "../../infrastructure/output/ConsolePrinter"
import { StatementPrinter } from "./StatementPrinter"

describe('StatementPrinter', () => {
  describe('when there are no transactions', () => {
    it('should print the header', () => {
      const printer = new ConsolePrinter()
      const statementPrinter = new StatementPrinter(printer)
      const printLineSpy = jest.spyOn(printer, 'printLine')

      statementPrinter.print([])

      expect(printLineSpy).toHaveBeenCalledWith('Date || Amount || Balance')
    })
  })

  describe('when there are transactions', () => {
    it('should print the transactions', () => {
      const printer = new ConsolePrinter()
      const statementPrinter = new StatementPrinter(printer)
      const printLineSpy = jest.spyOn(printer, 'printLine')

      const transactions = [
        new Transaction('123', -50, new Date(2025, 1, 1)),
        new Transaction('123', 100, new Date(2025, 1, 2)),
      ]

      statementPrinter.print(transactions)

      expect(printLineSpy).toHaveBeenNthCalledWith(1, 'Date || Amount || Balance')
      expect(printLineSpy).toHaveBeenNthCalledWith(2, '02/02/2025 || 100 || 50')
      expect(printLineSpy).toHaveBeenNthCalledWith(3, '01/02/2025 || -50 || -50')
    })
  })
})
