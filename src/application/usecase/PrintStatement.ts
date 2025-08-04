import { AccountRepository } from "../repository/AccountRepository";
import { TransactionRepository } from "../repository/TransactionRepository";
import { StatementPrinter } from "../service/StatementPrinter";
import { UseCase } from "./Usecase";

export type PrintStatementParams = {
  accountId: string
}

export class PrintStatement implements UseCase<PrintStatementParams> {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly transactionRepository: TransactionRepository,
    private readonly statementPrinter: StatementPrinter
  ) {}

  async execute(params: PrintStatementParams): Promise<void> {
    const account = await this.accountRepository.findById(params.accountId)

    if(!account) {
      throw new Error('Account not found')
    }
  
    const transactions = await this.transactionRepository.findAllByAccountId(account.getId())
    this.statementPrinter.print(transactions)
  }
}
