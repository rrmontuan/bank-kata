import { Transaction } from "../../domain/entity/Transaction";
import { AccountRepository } from "../repository/AccountRepository";
import { TransactionRepository } from "../repository/TransactionRepository";
import { UseCase } from "./Usecase";

export type DepositParams = {
  accountId: string
  amount: number
}

export class Deposit implements UseCase<DepositParams> {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly transactionRepository: TransactionRepository
  ) {}

  async execute(params: DepositParams): Promise<void> {
    const account = await this.accountRepository.findById(params.accountId)

    if(!account) {
      throw new Error('Account not found')
    }

    const transaction = new Transaction(account.getId(), params.amount, new Date())

    this.transactionRepository.save(transaction)
  }
}
